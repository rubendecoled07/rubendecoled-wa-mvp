import fs from 'fs';
import path from 'path';

const projectRoot = path.resolve(__dirname, '..', '..');

const filesToCheck = [
  'kb/rubendecoled.md',
  'kb/love-cocteleria.md',
  'kb/jpdecoglobos.md',
  'kb/latinos-show.md',
  'src/prompts/system.txt'
];

let hasErrors = false;

for (const relPath of filesToCheck) {
  const fullPath = path.resolve(projectRoot, relPath);
  try {
    if (!fs.existsSync(fullPath)) {
      console.error(`Error: El archivo "${relPath}" no existe.`);
      hasErrors = true;
      continue;
    }

    const content = fs.readFileSync(fullPath, 'utf-8');
    if (content.length === 0) {
      console.error(`Error: El archivo "${relPath}" está vacío.`);
      hasErrors = true;
      continue;
    }

    console.log(`Archivo: ${relPath} | Leído: Correcto | Caracteres: ${content.length}`);
  } catch (error) {
    console.error(`Error al leer "${relPath}":`, error);
    hasErrors = true;
  }
}

if (hasErrors) {
  process.exit(1);
}
