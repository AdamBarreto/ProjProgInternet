const express = require('express');
const router = express.Router();
const {verifyAuth, requireRole} = require('../middlewares/sessao');
const ResultadoService = require('../services/resultadoService');
const QuizService = require('../services/quizService');

router.get('/cadastro', (req, res) => {
    res.render('cadastro');
});
router.get('/index', (req, res) => {
    res.render('index');
})
router.get('/login', (req, res) => {
    res.render('login');
});

router.get('/desempenho', verifyAuth, requireRole('aluno'), async (req, res, next) => {
    try {
        const resultados = await ResultadoService.listarByAluno(req.session.user.username);
        res.render('desempenho', { resultados });
    } catch (error) {
        next(error);
    }
});

router.get('/gerenciamento', verifyAuth, (req, res) => {
    res.render('gerenciamento');
});

router.get('/opcoes', verifyAuth, (req, res) => {
    const usuario = req.session.user;
    if(!usuario){
        res.redirect('/login');
    } else {
        res.render('opcoes', { role: usuario.role });
    };
});

router.get('/quiz', verifyAuth, requireRole('aluno'), async (req, res, next) => {
    try {
        const idQuiz = Number(req.query.idQuiz);
        if (!Number.isSafeInteger(idQuiz) || idQuiz < 1) {
            const erro = new Error('Informe um ID de quiz válido.');
            erro.status = 400;
            throw erro;
        }

        const quiz = await QuizService.exibirQuiz(idQuiz, req.session.user);
        res.render('quiz', { quiz });
    } catch (error) {
        next(error);
    }
});

router.get('/scores', verifyAuth, requireRole('docente'), async (req, res, next) => {
    try {
        const resultados = await ResultadoService.listarByDocente(req.session.user.username);
        res.render('scores', { resultados });
    } catch (error) {
        next(error);
    }
});

router.get('/meus-quizzes', verifyAuth, requireRole('docente'), async (req, res, next) => {
    try {
        const quizzes = await QuizService.listarByDocente(req.session.user);
        res.render('meus-quizzes', { quizzes });
    } catch (error) {
        next(error);
    }
});

router.get('/pre-quiz', verifyAuth, requireRole('docente'), (req, res) => {
    res.render('pre-quiz', { quiz: null });
});

router.get('/pre-quiz/:idQuiz', verifyAuth, requireRole('docente'), async (req, res, next) => {
    try {
        const quiz = await QuizService.exibirQuiz(req.params.idQuiz, req.session.user);
        res.render('pre-quiz', { quiz });
    } catch (error) {
        next(error);
    }
});

router.get('/hospedar', verifyAuth, requireRole('docente'), async (req, res, next) => {
    try {
        const quizzes = await QuizService.listarByDocente(req.session.user);
        res.render('hospedar', { quizzes });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
