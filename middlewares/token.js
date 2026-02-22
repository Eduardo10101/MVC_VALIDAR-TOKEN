import jwt from 'jsonwebtoken';

import dotenv from 'dotenv';

dotenv.config();


const verificarToken = async (req, res, next) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if(!token){
        return res.status(403).json({Erro: 'Erro ao gerar token'})
    }

    try {
        const verificador = jwt.verify(token, process.env.JWT_SECRET)

        req.usuario = verificador;
        next();
    } catch (error) {
        res.status(500).json({ Mensagem: 'Token inválido ou expirado.' })
    }
}

export default verificarToken