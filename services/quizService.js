const QuizRepositorio = require('../models/quizzes/quizRepositorio');
const QuizQuestaoRepositorio = require('../models/quizzes/quizQuestaoRepositorio');
const AlternativaRepositorio = require('../models/questoes/alternativaRepositorio');
const QuestaoRepositorio = require('../models/questoes/questaoRepositorio');

const erroHttp = (status, mensagem) => {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
};

const QuizService = {
    salvarCompleto: async (id_quiz, dados, usuario) => {
        const disciplina = String(dados.disciplina || '').trim();
        const quantidade = Number(dados.quantidade_questoes);

        if (!disciplina) throw erroHttp(400, 'Informe o tema/disciplina do quiz.');
        if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 15) {
            throw erroHttp(400, 'A quantidade de questões deve estar entre 1 e 15.');
        }

        const questoes = [];
        for (let indice = 1; indice <= quantidade; indice++) {
            const enunciado = String(dados[`questao_${indice}_enunciado`] || '').trim();
            const alternativas = [1, 2, 3, 4].map((ordem) =>
                String(dados[`questao_${indice}_alternativa_${ordem}`] || '').trim()
            );
            const gabarito = Number(dados[`questao_${indice}_gabarito`]);

            if (enunciado.length < 5) {
                throw erroHttp(400, `O enunciado da questão ${indice} deve ter pelo menos 5 caracteres.`);
            }
            if (alternativas.some((texto) => texto.length === 0)) {
                throw erroHttp(400, `Preencha todas as alternativas da questão ${indice}.`);
            }
            if (![1, 2, 3, 4].includes(gabarito)) {
                throw erroHttp(400, `Selecione a alternativa correta da questão ${indice}.`);
            }

            questoes.push({
                enunciado,
                etiqueta: disciplina,
                tipo: 'multipla_escolha',
                alternativas: alternativas.map((texto, ordemIndice) => ({
                    ordem: ordemIndice + 1,
                    texto,
                    correta: ordemIndice + 1 === gabarito
                }))
            });
        }

        let quizAtual;
        if (id_quiz) {
            quizAtual = await QuizRepositorio.buscarById(id_quiz);
            if (!quizAtual) throw erroHttp(404, 'Quiz não encontrado');
            if (quizAtual.id_docente !== usuario.username) {
                throw erroHttp(403, 'Você só pode editar seus próprios quizzes');
            }
            quizAtual = await QuizRepositorio.atualizar(id_quiz, disciplina, quantidade);
        } else {
            const novoId = await QuizRepositorio.criar(usuario.username, disciplina, quantidade);
            quizAtual = await QuizRepositorio.buscarById(novoId);
        }

        const idsQuestoes = [];
        for (const dadosQuestao of questoes) {
            const criada = await QuestaoRepositorio.criarCompleta(usuario.username, dadosQuestao);
            idsQuestoes.push(criada.id_questao);
        }
        await QuizQuestaoRepositorio.substituir(quizAtual.id_quiz, idsQuestoes);

        return { ...quizAtual, questoes: idsQuestoes };
    },

    criar: async (quiz, usuario) => {
        const id_quiz = await QuizRepositorio.criar(
            usuario.username,
            quiz.disciplina.trim(),
            quiz.quantidade_questoes
        );
        return { id_quiz: id_quiz };
    },

    listarByDocente: async (usuario) => {
        return QuizRepositorio.listarByDocente(usuario.username);
    },

    atualizar: async (id_quiz, disciplina, quantidade_questoes, usuario) => {
        const existente = await QuizRepositorio.buscarById(id_quiz);
        if (!existente) {
            throw erroHttp(404, 'Quiz não encontrado');
        }
        if (existente.id_docente !== usuario.username) {
            throw erroHttp(403, 'Você só pode editar seus próprios quizzes');
        }

        return QuizRepositorio.atualizar(id_quiz, disciplina, quantidade_questoes);
    },

    exibirQuiz: async (id_quiz, usuario) => {
        const quiz = await QuizRepositorio.buscarById(id_quiz);
        if (!quiz) {
            throw erroHttp(404, 'Quiz não encontrado');
        }
        if (usuario && quiz.id_docente !== usuario.username) {
            throw erroHttp(403, 'Você só pode visualizar seus próprios quizzes');
        }

        const questoes = await QuizQuestaoRepositorio.listar(quiz.id_quiz);
        const questoesComAlternativas = await Promise.all(
            questoes.map(async (questao) => ({
                ...questao,
                alternativas: await AlternativaRepositorio.listarByQuestao(questao.id_questao)
            }))
        );

        return { ...quiz, questoes: questoesComAlternativas };
    },

    deletar: async (id_quiz) => {
        try {
            return await QuizRepositorio.deletar(id_quiz);
        } catch (error) {
            if (error.code === '23503') {
                throw erroHttp(409, 'Não é possível excluir um quiz que possui resultados');
            }
            throw error;
        }
    },

    listarQuestoes: async (id_quiz) => {
        return await QuizQuestaoRepositorio.listar(id_quiz);
    },

    adicionarQuestao: async (id_quiz, id_questao) => {
        return await QuizQuestaoRepositorio.adicionar(id_quiz, id_questao);
    },

    removerQuestao: async (id_quiz, id_questao) => {        
        return await QuizQuestaoRepositorio.adicionar(id_quiz, id_questao);
    }
};

module.exports = QuizService;
