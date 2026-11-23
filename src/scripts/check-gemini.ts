import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error('Error: Falta la variable GEMINI_API_KEY en el archivo de entorno.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function checkGemini() {
  try {
    const response = await ai.models.list();
    const textModels: string[] = [];

    for await (const model of response) {
      const actions = model.supportedActions || (model as any).supportedGenerationMethods;
      const supportsTextGeneration =
        Array.isArray(actions) &&
        (actions.includes('generateContent') || actions.includes('generate_content'));

      if (supportsTextGeneration && model.name) {
        textModels.push(model.name);
      }
    }

    if (textModels.length === 0) {
      console.log('No se encontraron modelos que admitan generación de texto.');
    } else {
      console.log('Modelos disponibles que admiten generación de texto:');
      for (const name of textModels) {
        console.log(`- ${name}`);
      }
    }
  } catch (err: any) {
    const code = err?.status || err?.code || 'Desconocido';
    const message = (err?.message || 'Error al conectar con la API de Gemini').split('\n')[0];
    console.error(`Error al consultar modelos de Gemini: Código: ${code} - Mensaje: ${message}`);
    process.exit(1);
  }
}

checkGemini();
