const pool = require('../db.js');

const QuizRepositorio = {

    criar: async (id_docente, disciplina, quantidade_questoes) => {

        const resultado = await pool.query(
            `INSERT INTO quiz (id_docente, disciplina, quantidade_questoes)
             VALUES ($1, $2, $3)
             RETURNING id_quiz`,
            [id_docente, disciplina, quantidade_questoes]
        );

        return resultado.rows[0].id_quiz;
    },

    listar: async () => {
        const resultado = await pool.query('SELECT * FROM quiz ORDER BY id_quiz DESC');
        return resultado.rows;
    },

    buscarById: async (id_quiz) => {
        const resultado = await pool.query(
            'SELECT * FROM quiz WHERE id_quiz = $1',
            [id_quiz]
        );

        return resultado.rows[0];
    },

    listarByDocente: async (id_docente) => {
        const resultado = await pool.query(
            'SELECT * FROM quiz WHERE id_docente = $1 ORDER BY id_quiz DESC',
            [id_docente]
        );

        return resultado.rows;
    },

    atualizar: async (id_quiz, disciplina, quantidade_questoes) => {
        const resultado = await pool.query(
            `UPDATE quiz
             SET disciplina = $1, quantidade_questoes = $2
             WHERE id_quiz = $3
             RETURNING *`,
            [disciplina, quantidade_questoes, id_quiz]
        );

        return resultado.rows[0] || null;
    },

    //provavelmente não vai ser usado
    deletar: async (id_quiz) => {
        const resultado = await pool.query(
            'DELETE FROM quiz WHERE id_quiz = $1',
            [id_quiz]
        );

        return resultado.rowCount > 0;
    }

};

module.exports = QuizRepositorio;
