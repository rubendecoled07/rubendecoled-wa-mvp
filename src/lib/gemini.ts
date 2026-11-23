import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const projectRoot = path.resolve(__dirname, '..', '..');

const kbFiles = [
  'kb/rubendecoled.md',
  'kb/love-cocteleria.md',
  'kb/jpdecoglobos.md',
  'kb/latinos-show.md',
];

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getCurrentDateTime(): string {
  return new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Madrid',
  }).format(new Date());
}

export async function generateGeminiReply(
  clientMessage: string,
  conversationHistory: ChatMessage[] = []
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  const modelName = process.env.GEMINI_MODEL;

  if (!apiKey) {
    throw new Error('Falta la variable GEMINI_API_KEY en el entorno.');
  }

  if (!modelName) {
    throw new Error('Falta la variable GEMINI_MODEL en el entorno.');
  }

  if (!clientMessage.trim()) {
    throw new Error('El mensaje del cliente está vacío.');
  }

  const systemPrompt = fs.readFileSync(
    path.join(projectRoot, 'src', 'prompts', 'system.txt'),
    'utf-8'
  );

  const kbContent = kbFiles
    .map((file) => fs.readFileSync(path.join(projectRoot, file), 'utf-8'))
    .join('\n\n');

  const currentDateTime = getCurrentDateTime();

  const historyText = conversationHistory
    .map((message) => {
      const sender =
        message.role === 'user' ? 'Cliente' : 'Asistente';

      return `${sender}: ${message.content}`;
    })
    .join('\n');

  const contextualMessage =
    `Fecha y hora actual en España: ${currentDateTime} (Europe/Madrid).\n\n` +
    (historyText
      ? `=== CONVERSACIÓN ANTERIOR ===\n${historyText}\n\n`
      : '') +
    `Mensaje nuevo del cliente: ${clientMessage}`;

  const ai = new GoogleGenAI({ apiKey });

  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: contextualMessage,
        config: {
          systemInstruction:
            `${systemPrompt}\n\n` +
            '=== INFORMACIÓN DE CONTEXTO (BASE DE CONOCIMIENTO) ===\n' +
            kbContent,
        },
      });

      const reply = response.text?.trim();

      if (!reply) {
        throw new Error('Gemini no devolvió una respuesta de texto.');
      }

      return reply;
    } catch (error) {
      lastError = error;

      const message =
        error instanceof Error ? error.message : String(error);

      console.error(
        `Intento ${attempt} de ${maxAttempts} con Gemini falló: ${message}`
      );

      if (attempt < maxAttempts) {
        console.log('Esperando 1 segundo antes de reintentar...');
        await wait(1000);
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Gemini no pudo generar una respuesta.');
}