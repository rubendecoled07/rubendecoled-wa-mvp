import dotenv from 'dotenv';
dotenv.config();

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
  console.error('Error: Faltan las variables SUPABASE_URL o SUPABASE_SECRET_KEY en el entorno.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseSecretKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

const tables = ['contacts', 'conversations', 'leads'];

async function runCheck() {
  let hasErrors = false;

  console.log('Iniciando comprobación de conexión con Supabase...');

  for (const table of tables) {
    try {
      const { count, error } = await supabase
        .from(table)
        .select('*', { count: 'exact', head: true });

      if (error) {
        console.error(`Error en tabla "${table}": Código: ${error.code || 'Desconocido'} - Mensaje: ${error.message}`);
        hasErrors = true;
      } else {
        console.log(`Tabla "${table}": Conexión correcta. Registros encontrados: ${count ?? 0}`);
      }
    } catch (err: any) {
      console.error(`Excepción en tabla "${table}": Código: ${err?.code || 'Desconocido'} - Mensaje: ${err?.message || String(err)}`);
      hasErrors = true;
    }
  }

  if (hasErrors) {
    console.error('Comprobación finalizada con errores.');
    process.exit(1);
  } else {
    console.log('Comprobación de Supabase completada con éxito.');
  }
}

runCheck();
