import db from "../config/db.js";

const usuario = {
    buscaUser: async () => {
        try {
            const [rows] = await db.query('SELECT * FROM usuarios')
            return rows
        } catch (error) {
            throw error
        }
    },

    criar: async (nome, email) => {
        try {
            const criando = 'INSERT INTO usuarios (nome, email) VALUES (?,?)'
            const [result] = await db.query(criando, [nome, email]);
            return result;
        } catch (error) {
            throw error
        }
    },

    atualizar: async (id, nome, email) => {
        try {
            const atualizando = 'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?';
            const [result] = await db.query(atualizando, [nome, email, id]);
            return result;
        } catch (error) {
            throw error;
        }
    },

    deletar: async (id) => {
        try {
            const deletando = 'DELETE FROM usuarios WHERE id = ?';
            const [result] = await db.query(deletando, [id]);
            return result;
        } catch (error) {
            throw error;
        }
    },

    verificarEmail: async (email) => {
        const verificando = 'SELECT * FROM usuarios WHERE email = ?'
        const [result] = await db.query(verificando, [email])
        return result[0];
    }
}

export default usuario;