import express from 'express';
const app = express();
import router from './routes/usuario.js';
const PORT = 8000;

app.use(express.json());

app.use('/usuarios', router);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});