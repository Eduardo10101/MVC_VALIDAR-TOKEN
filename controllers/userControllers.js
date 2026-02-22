import usuario from "../models/users.js"
import jwt from 'jsonwebtoken';

import dotenv from 'dotenv';

dotenv.config();

const listarUser = async (req, res) => {
    try {
        const listar = await usuario.buscaUser();
        res.json(listar);
    } catch (error) {
        res.status(500).json('Erro ao listar usuarios');
    }
}

const criarUser = async (req, res) => {
    try {
        const {nome, email} = req.body;
        const emailVerificado = await usuario.verificarEmail(email);

        if(emailVerificado){
            return res.json('E-mail já cadastrado')
        }

        const userCriado = await usuario.criar(nome, email);
        res.status(201).json({
            Mensagem: 'User criado',
            id: userCriado.insertId
        })
    } catch (error) {
        res.status(500).json('Erro ao criar usuario');
    }
}

const userAtualizado = async (req, res) => {
    try {
        const {id} = req.params;
        const {nome, email} = req.body;

        const emailVerificado = await usuario.verificarEmail(email);

        if(emailVerificado){
            return res.json('E-mail já está cadastrado')
        }

        await usuario.atualizar(nome, email, id);
        res.status(201).json('Usuario atualizado');
    
    } catch (error) {
        res.status(500).json('Erro ao atualizar usuario');
    }
}    

const deletando = async (req, res) => {
    try {
        const {id} = req.params;

        await usuario.deletar(id);
    } catch (error) {
        res.status(500).json('Erro ao deletar usuario');
    }
}

const login = async (req, res) => {
    try {
        const {nome, email} = req.body

        const emailCheck = await usuario.verificarEmail(email);
        if(!emailCheck){
            return res.status(500).json({Erro: 'Este usuário não existe.'})
        }

        const token = jwt.sign(
            {id: usuario.id, nome: usuario.nome},
            process.env.JWT_SECRET,
            {expiresIn: '3h'}
        );
        return res.status(201).json({Mensagem: 'Token gerado', token})
    } catch (error) {
        res.status(500).json('Erro ao criar token');
    }
}

export default {
    listarUser,
    criarUser,
    userAtualizado,
    deletando,
    login
}