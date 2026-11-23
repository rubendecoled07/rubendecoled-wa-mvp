import dotenv from 'dotenv';
dotenv.config();

import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL;

if (!apiKey) {
  console.error('Error: Falta la variable GEMINI_API_KEY en el entorno.');
  process.exit(1);
}

if (!modelName) {
  console.error('Error: Falta la variable GEMINI_MODEL en el entorno.');
  process.exit(1);
}

const resolvedModel: string = modelName;

const projectRoot = path.resolve(__dirname, '..', '..');

// 3. Lee las instrucciones de src/prompts/system.txt y los cuatro archivos de la carpeta kb
const systemPrompt = fs.readFileSync(path.join(projectRoot, 'src', 'prompts', 'system.txt'), 'utf-8');

const kbFiles = [
  'kb/rubendecoled.md',
  'kb/love-cocteleria.md',
  'kb/jpdecoglobos.md',
  'kb/latinos-show.md'
];

const kbContent = kbFiles
  .map((file) => fs.readFileSync(path.join(projectRoot, file), 'utf-8'))
  .join('\n\n');

// 4. Envía las instrucciones como instrucciones del sistema y la información de kb como contexto.
// 5. Usa únicamente este mensaje ficticio de cliente: "Hola, quiero información sobre cócteles para un evento."
const clientMessage = 'Hola, quiero información sobre cócteles para un evento.';

const ai = new GoogleGenAI({ apiKey });

async function runTest() {
  try {
    const response = await ai.models.generateContent({
      model: resolvedModel,
      contents: clientMessage,
      config: {
        systemInstruction: `${systemPrompt}\n\n=== INFORMACIÓN DE CONTEXTO (BASE DE CONOCIMIENTO) ===\n${kbContent}`,
      },
    });

    console.log(`Modelo utilizado: ${resolvedModel}`);
    console.log('Respuesta de texto:');
    console.log(response.text);
  } catch (err: any) {
    const code = err?.status || err?.code || 'Desconocido';
    const message = (err?.message || 'Error al conectar con la API de Gemini').split('\n')[0];
    console.error(`Error en generación con Gemini: Código: ${code} - Mensaje: ${message}`);
    process.exit(1);
  }
}

runTest();
