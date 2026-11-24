/**
 * Envía un mensaje de texto por WhatsApp.
 */
export async function sendWhatsAppMessage(
  to: string,
  text: string
): Promise<void> {
  const accessToken = process.env.META_ACCESS_TOKEN;
  const phoneNumberId = process.env.META_PHONE_NUMBER_ID;

  if (!accessToken || !phoneNumberId) {
    throw new Error(
      'Faltan variables de entorno META_ACCESS_TOKEN o META_PHONE_NUMBER_ID.'
    );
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

    throw new Error(
      `Error al enviar mensaje WhatsApp: ${response.status} - ${errorText}`
    );
  }
}

/**
 * Envía un menú con tres botones por WhatsApp.
 */
export async function sendWhatsAppMenu(to: string): Promise<void> {
  const accessToken = process.env.META_ACCESS_TOKEN;
  const phoneNumberId = process.env.META_PHONE_NUMBER_ID;

  if (!accessToken || !phoneNumberId) {
    throw new Error(
      'Faltan variables de entorno META_ACCESS_TOKEN o META_PHONE_NUMBER_ID.'
    );
  }

  const url = `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`;

  const body = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
    type: 'interactive',
    interactive: {
      type: 'button',
      body: {
        text: 'Hola, soy el asistente de RUBENDECOLED. ¿En qué puedo ayudarte?',
      },
      action: {
        buttons: [
          {
            type: 'reply',
            reply: {
              id: 'menu_servicios',
              title: 'Ver servicios',
            },
          },
          {
            type: 'reply',
            reply: {
              id: 'menu_presupuesto',
              title: 'Pedir presupuesto',
            },
          },
          {
            type: 'reply',
            reply: {
              id: 'menu_contacto',
              title: 'Contactar con Rubén',
            },
          },
        ],
      },
    },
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

    throw new Error(
      `Error al enviar menú WhatsApp: ${response.status} - ${errorText}`
    );
  }
}