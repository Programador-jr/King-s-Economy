// Servidor Express da King's Finance.
// Entrega as páginas geradas pelo Astro (pasta dist/) no caminho /finance.
// Rotas de API futuras (ex.: "Envie sua dúvida") entram aqui.
import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(raiz, '..', 'dist');
const BASE = '/finance';
const porta = Number(process.env.PORT) || 3000;

const app = express();
app.disable('x-powered-by');

app.get('/', (_req, res) => res.redirect(302, `${BASE}/`));
app.use(BASE, express.static(dist, { extensions: ['html'], maxAge: '1h' }));
app.use((_req, res) => res.status(404).sendFile(path.join(dist, '404.html')));

app.listen(porta, () => {
  console.log(`King's Finance em http://localhost:${porta}${BASE}/`);
});
