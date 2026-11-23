/**
 * Envía un mensaje de texto a un número de WhatsApp vía la API de Meta.
 * No se llama todavía: se activa desde el webhook cuando el asistente genera una respuesta.
 */
export async function sendWhatsAppMessage(to: string, text: string): Promise<void> {
  const accessToken = process.env.META_ACCESS_TOKEN;
  const phoneNumberId = process.env.META_PHONE_NUMBER_ID;

  if (!accessToken || !phoneNumberId) {
    throw new Error('Faltan variables de entorno META_ACCESS_TOKEN o META_PHONE_NUMBER_ID.');
  }

  const url = `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`;

  const body = {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body: text },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Error al enviar mensaje WhatsApp: ${response.status} - ${errorText}`);
  }
}
