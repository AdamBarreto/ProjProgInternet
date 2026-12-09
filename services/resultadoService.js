const resultadoRepositorio = require('../models/quizzes/resultadoRepositorio');
const QuizService = require('./quizService');

const erroHttp = (status, mensagem) => {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
};

const ResultadoService = {

    criar: async (id_quiz, resultado, aluno) => {
        const idQuiz = Number(id_quiz);
        if (!Number.isSafeInteger(idQuiz) || idQuiz < 1) {
            throw erroHttp(400, 'ID de quiz inválido.');
        }
        if (!resultado || typeof resultado !== 'object') {
            throw erroHttp(400, 'Dados do resultado inválidos.');
        }

        const quiz = await QuizService.exibirQuiz(idQuiz, aluno);
        const respostas = resultado.respostas;
        const tempoConclusao = Number(resultado.tempo_conclusao);

        if (!respostas || typeof respostas !== 'object' || Array.isArray(respostas)) {
            throw erroHttp(400, 'Responda todas as questões do quiz.');
        }
        if (!Number.isFinite(tempoConclusao) || tempoConclusao < 0) {
            throw erroHttp(400, 'Tempo de conclusão inválido.');
        }
        if (quiz.questoes.length === 0 || Object.keys(respostas).length !== quiz.questoes.length) {
            throw erroHttp(400, 'Responda todas as questões do quiz.');
        }

        let acertos = 0;
        for (const questao of quiz.questoes) {
            const resposta = respostas[`q${questao.id_questao}`];
            const ordemSelecionada = Number(resposta);
            const alternativa = questao.alternativas.find(
                (item) => Number(item.ordem_alternativa) === ordemSelecionada
            );

            if (!Number.isInteger(ordemSelecionada) || !alternativa) {
                throw erroHttp(400, 'Uma ou mais respostas são inválidas.');
            }
            if (alternativa.correta) {
                acertos++;
            }
        }

        return resultadoRepositorio.criar(
            idQuiz,
            aluno.username,
            acertos,
            tempoConclusao
        );
    },

    listarByAluno: async (aluno) => {
        return resultadoRepositorio.listarByAluno(aluno);
    },

    listarByDocente: async (docente) => {
        return resultadoRepositorio.listarByDocente(docente);
    },

    buscarById: async (id_quiz, id_aluno) => {
        return resultadoRepositorio.buscarById(id_quiz, id_aluno);
    },

    deletar: async (id_quiz, id_aluno) => {
        return resultadoRepositorio.deletar(id_quiz, id_aluno);
    }
};

module.exports = ResultadoService;