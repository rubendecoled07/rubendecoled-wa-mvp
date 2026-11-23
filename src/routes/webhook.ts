import { Router, Request, Response } from 'express';
import { supabase } from '../lib/supabase';
import { generateGeminiReply } from '../lib/gemini';
import { sendWhatsAppMessage } from '../lib/whatsapp';

const router = Router();

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

/**
 * GET /webhook
 * Verificación del webhook de Meta WhatsApp Business.
 */
router.get('/', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  const verifyToken = process.env.META_VERIFY_TOKEN;

  console.log(
    'Diagnóstico seguro:',
    'modo =', mode,
    '| token del servidor existe =', Boolean(verifyToken),
    '| longitud servidor =', verifyToken?.length ?? 0,
    '| longitud recibida =', typeof token === 'string' ? token.length : 0,
    '| coincide =', token === verifyToken
  );

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('Webhook verificado correctamente.');
    res.status(200).send(challenge);
  } else {
    console.warn('Fallo en la verificación del webhook: token incorrecto.');
    res.sendStatus(403);
  }
});

/**
 * POST /webhook
 * Recibe notificaciones de mensajes entrantes de WhatsApp.
 */
router.post('/', async (req: Request, res: Response) => {
  res.sendStatus(200);

  try {
    const body = req.body;

    if (body?.object !== 'whatsapp_business_account') return;

    const entry = body?.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messages = value?.messages;

    if (!messages || messages.length === 0) return;

    const message = messages[0];

    if (message.type !== 'text') {
      console.log(`Tipo de mensaje no soportado: ${message.type}`);
      return;
    }

    const senderPhone = message.from;
    const incomingText = message.text?.body;

    if (!senderPhone || !incomingText) return;

    console.log(`Mensaje recibido de ${senderPhone}: ${incomingText}`);

    // 1. Guardar o actualizar el contacto en Supabase
    const { data: contactData, error: contactError } = await supabase
      .from('contacts')
      .upsert(
        { phone_number: senderPhone },
        { onConflict: 'phone_number', ignoreDuplicates: false }
      )
      .select('id')
      .single();

    if (contactError) {
      console.error('Error al guardar el contacto:', contactError.message);
      return;
    }

    const contactId = contactData?.id;

    if (!contactId) {
      console.error('No se pudo obtener el ID del contacto.');
      return;
    }

    // 2. Buscar una conversación existente para este contacto
    const { data: existingConversation, error: existingConversationError } =
      await supabase
        .from('conversations')
        .select('id')
        .eq('contact_id', contactId)
        .maybeSingle();

    if (existingConversationError) {
      console.error(
        'Error al buscar la conversación:',
        existingConversationError.message
      );
      return;
    }

    let conversationId: string;

    if (existingConversation) {
      conversationId = existingConversation.id;
    } else {
      const { data: newConversation, error: conversationError } =
        await supabase
          .from('conversations')
          .insert({
            contact_id: contactId,
            status: 'open',
          })
          .select('id')
          .single();

      if (conversationError) {
        console.error(
          'Error al guardar la conversación:',
          conversationError.message
        );
        return;
      }

      conversationId = newConversation.id;
    }

    console.log(
      `Contacto ID: ${contactId} | Conversación ID: ${conversationId}`
    );

    // 3. Guardar el mensaje del cliente
    const { error: saveIncomingMessageError } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        role: 'user',
        content: incomingText,
      });

    if (saveIncomingMessageError) {
      console.error(
        'Error al guardar el mensaje del cliente:',
        saveIncomingMessageError.message
      );
      return;
    }

    // 4. Obtener los últimos 10 mensajes anteriores
    const { data: previousMessages, error: previousMessagesError } =
      await supabase
        .from('messages')
        .select('role, content')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: false })
        .limit(10);

    if (previousMessagesError) {
      console.error(
        'Error al obtener el historial:',
        previousMessagesError.message
      );
      return;
    }

    const conversationHistory: ChatMessage[] = (previousMessages ?? [])
      .reverse()
      .map((item) => ({
        role: item.role as 'user' | 'assistant',
        content: item.content,
      }));

    // 5. Generar la respuesta con Gemini
    console.log('Generando respuesta con Gemini...');

    let generatedReply: string;

    try {
      generatedReply = await generateGeminiReply(
        incomingText,
        conversationHistory
      );

      console.log('Respuesta generada por Gemini:');
      console.log(generatedReply);
    } catch (geminiError) {
      const errorMessage =
        geminiError instanceof Error
          ? geminiError.message
          : String(geminiError);

      console.error('Gemini no pudo generar una respuesta:', errorMessage);

      generatedReply =
        'Gracias por tu mensaje. En este momento estamos experimentando una incidencia temporal. Inténtalo de nuevo en unos minutos.';
    }

    // 6. Guardar la respuesta del asistente
    const { error: saveAssistantMessageError } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        role: 'assistant',
        content: generatedReply,
      });

    if (saveAssistantMessageError) {
      console.error(
        'Error al guardar la respuesta del asistente:',
        saveAssistantMessageError.message
      );
    }

    // 7. Enviar la respuesta por WhatsApp
    console.log('Enviando respuesta por WhatsApp...');

    await sendWhatsAppMessage(senderPhone, generatedReply);

    console.log('Respuesta enviada por WhatsApp.');
  } catch (err: any) {
    console.error(
      'Error inesperado en el webhook:',
      err?.message || String(err)
    );
  }
});

export default router;