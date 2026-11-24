import { Router, Request, Response } from 'express';
import { supabase } from '../lib/supabase';
import { generateGeminiReply } from '../lib/gemini';
import {
  sendWhatsAppMessage,
  sendWhatsAppMenu,
} from '../lib/whatsapp';

const router = Router();

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

/**
 * GET /webhook
 * Verificación del webhook de Meta.
 */
router.get('/', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  const verifyToken = process.env.META_VERIFY_TOKEN;

  if (
    verifyToken &&
    mode === 'subscribe' &&
    token === verifyToken
  ) {
    console.log('Webhook verificado correctamente.');
    res.status(200).send(challenge);
    return;
  }

  console.warn('Fallo en la verificación del webhook.');
  res.sendStatus(403);
});

/**
 * POST /webhook
 * Recibe mensajes de texto y respuestas de los botones.
 */
router.post('/', async (req: Request, res: Response) => {
  res.sendStatus(200);

  try {
    const body = req.body;

    if (body?.object !== 'whatsapp_business_account') return;

    const entry = body?.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const message = value?.messages?.[0];

    if (!message) return;

    const senderPhone = message.from;

    if (!senderPhone) return;

    let incomingText = '';
    let selectedButtonId = '';

    // Mensajes escritos por el usuario.
    if (message.type === 'text') {
      incomingText = message.text?.body?.trim() ?? '';
    }

    // Pulsaciones de los botones del menú.
    else if (
      message.type === 'interactive' &&
      message.interactive?.type === 'button_reply'
    ) {
      const buttonReply = message.interactive.button_reply;

      selectedButtonId = buttonReply?.id ?? '';
      incomingText = buttonReply?.title?.trim() ?? '';

      switch (selectedButtonId) {
        case 'menu_servicios':
          incomingText = 'Quiero información sobre vuestros servicios.';
          break;

        case 'menu_presupuesto':
          incomingText = 'Quiero solicitar un presupuesto.';
          break;

        case 'menu_contacto':
          incomingText = 'Quiero contactar con Rubén.';
          break;

        default:
          console.log('Botón no reconocido.');
          return;
      }
    } else {
      console.log(`Tipo de mensaje no soportado: ${message.type}`);
      return;
    }

    if (!incomingText) return;

    const normalizedText = incomingText.toLowerCase();

    // El menú no necesita consultar a Gemini.
    if (
      normalizedText === 'menu' ||
      normalizedText === 'menú'
    ) {
      await sendWhatsAppMenu(senderPhone);
      console.log('Menú enviado por WhatsApp.');
      return;
    }

    // 1. Guardar o actualizar el contacto.
    const { data: contactData, error: contactError } =
      await supabase
        .from('contacts')
        .upsert(
          { phone_number: senderPhone },
          {
            onConflict: 'phone_number',
            ignoreDuplicates: false,
          }
        )
        .select('id')
        .single();

    if (contactError) {
      console.error(
        'Error al guardar el contacto:',
        contactError.message
      );
      return;
    }

    const contactId = contactData?.id;

    if (!contactId) {
      console.error('No se pudo obtener el ID del contacto.');
      return;
    }

    // 2. Buscar o crear la conversación.
    const {
      data: existingConversation,
      error: existingConversationError,
    } = await supabase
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
      const {
        data: newConversation,
        error: conversationError,
      } = await supabase
        .from('conversations')
        .insert({
          contact_id: contactId,
          status: 'open',
        })
        .select('id')
        .single();

      if (conversationError || !newConversation) {
        console.error(
          'Error al crear la conversación:',
          conversationError?.message ??
            'No se recibió la conversación creada.'
        );
        return;
      }

      conversationId = newConversation.id;
    }

    // 3. Obtener el historial antes de guardar el mensaje actual.
    const {
      data: previousMessages,
      error: previousMessagesError,
    } = await supabase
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

    const conversationHistory: ChatMessage[] =
      (previousMessages ?? [])
        .reverse()
        .map((item) => ({
          role: item.role as 'user' | 'assistant',
          content: item.content,
        }));

    // 4. Guardar el mensaje actual del cliente.
    const { error: saveIncomingMessageError } =
      await supabase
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

    // 5. Preparar la respuesta.
    let generatedReply: string;

    if (selectedButtonId === 'menu_presupuesto') {
  generatedReply =
    '¡Claro! Para empezar, cuéntame:\n\n' +
    '• ¿Qué tipo de servicio necesitas?\n' +
    '• ¿Dónde se realizaría?\n' +
    '• ¿Para qué fecha lo necesitas? Si todavía no lo tienes decidido, no pasa nada.\n\n' +
    'Después te haré unas preguntas más concretas según el servicio que elijas.';
    } else if (selectedButtonId === 'menu_contacto') {
      generatedReply =
        'Estás hablando con el asistente automático. ' +
        'Puedes dejar tu nombre y el motivo de tu consulta para que queden ' +
        'registrados en esta conversación. ' +
        'Este botón todavía no envía un aviso a Rubén ni transfiere el chat a una persona.';
    } else {
      try {
        console.log('Generando respuesta con Gemini...');

        generatedReply = await generateGeminiReply(
          incomingText,
          conversationHistory
        );
      } catch (geminiError) {
        const errorMessage =
          geminiError instanceof Error
            ? geminiError.message
            : String(geminiError);

        console.error(
          'Gemini no pudo generar una respuesta:',
          errorMessage
        );

        generatedReply =
          'Gracias por tu mensaje. En este momento estamos ' +
          'experimentando una incidencia temporal. ' +
          'Inténtalo de nuevo en unos minutos.';
      }
    }

    // 6. Enviar la respuesta por WhatsApp.
    await sendWhatsAppMessage(senderPhone, generatedReply);

    console.log('Respuesta enviada por WhatsApp.');

    // 7. Guardar la respuesta después de enviarla.
    const { error: saveAssistantMessageError } =
      await supabase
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
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : String(error);

    console.error(
      'Error inesperado en el webhook:',
      errorMessage
    );
  }
});

export default router;