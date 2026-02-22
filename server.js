import express from 'express';
const app = express();
import router from './routes/usuario.js';

import dotenv from 'dotenv';

dotenv.config();

app.use(express.json());

app.use('/usuarios', router);

app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando em http://localhost:${process.env.PORT}`)
});