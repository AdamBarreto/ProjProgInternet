const pool = require('../db.js');

const UsuarioRepositorio = {

    criar: async (nome, username, email, senhahash, role) => {
        const sql = 'INSERT INTO usuario (nome, username, email, senhahash, role) VALUES ($1, $2, $3, $4, $5) RETURNING *';
        const valores = [nome, username, email, senhahash, role];
        
        try {
            const res = await pool.query(sql, valores);
     
            return res.rows[0];
        } catch (erro) {
            // O código '23505' é o erro de UNIQUE no PostgreSQL
            if (erro.code === '23505') {
                if (erro.detail.includes('username')) {
                    throw new Error('Este nome de usuário já está em uso.');
                }
                if (erro.detail.includes('email')) {
                    throw new Error('Este e-mail já está cadastrado.');
                }
            }
            throw erro;
        }
    },

    buscarById: async (username) => {
        const resultado = await pool.query(
            'SELECT * FROM usuario WHERE username = $1',
            [username]
        );

        return resultado.rows[0] || null;
    },

    listar: async() => {
        const sql = 'SELECT * FROM usuario';
        const res = await pool.query(sql);
        return res.rows;
    },
    listarAlunos: async() => {
        const sql = `SELECT * FROM usuario WHERE role = 'aluno'`;
        const res = await pool.query(sql);
        return res.rows;
    },
    listarDocentes: async() => {
        const sql = `SELECT * FROM usuario WHERE role = 'docente'`;
        const res = await pool.query(sql);
        return res.rows;
    },

    atualizar: async (nome, email, senhahash, username) => {

        const resultado = await pool.query(
            `UPDATE usuario
             SET nome = $1, email = $2, senhahash = $3
             WHERE username = $4`,
            [nome, email, senhahash, username]
        );

        return resultado.rowCount > 0;
    },
    
    deletar: async (username) => {
        const resultado = await pool.query(
            'DELETE FROM usuario WHERE username = $1',
            [username]
        );

        return resultado.rowCount > 0;
    }

};

module.exports = UsuarioRepositorio;
