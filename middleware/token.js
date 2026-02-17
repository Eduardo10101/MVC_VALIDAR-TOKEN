import jwt from 'jsonwebtoken';

const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if(!token){
        return res.status(500).json({Erro: 'Erro ao validar token'});
    }

    try {
        const decodificador = jwt.verify(token, 'du261008');

        req.usuario = decodificador;

        next();
    } catch (error) {
        res.status(403).json({ Mensagem: 'Token inválido ou expirado.' });
    }
}

export default verificarToken;