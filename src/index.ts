import 'dotenv/config';
import express, { Request, Response } from 'express';
import webhookRouter from './routes/webhook';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Ruta de salud
app.get('/', (req: Request, res: Response) => {
  res.json({ ok: true, message: 'RUBENDECOLED funcionando' });
});

// Rutas de WhatsApp Business
app.use('/webhook', webhookRouter);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
