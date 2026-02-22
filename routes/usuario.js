import express from 'express';
const router = express.Router();
import userControllers from '../controllers/userControllers.js';
import verificarToken from '../middlewares/token.js';

router.post('/cadastrar', userControllers.criarUser);
router.post('/login', userControllers.login);
router.put('/:id', userControllers.userAtualizado)
router.delete('/:id', userControllers.deletando);

router.get('/listar', verificarToken, userControllers.listarUser);

export default router;