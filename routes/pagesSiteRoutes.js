const express = require('express');
const router = express.Router();
const {verifyAuth, requireRole} = require('../middlewares/sessao');
const ResultadoService = require('../services/resultadoService');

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
router.get('/quiz', verifyAuth, (req, res) => {
    res.render('quiz');
});
router.get('/scores', verifyAuth, requireRole('docente'), async (req, res, next) => {
    try {
        const resultados = await ResultadoService.listarByDocente(req.session.user.username);
        res.render('scores', { resultados });
    } catch (error) {
        next(error);
    }
});
router.get('/hospedar' , verifyAuth, requireRole('docente'), (req, res) => {
    res.render('hospedar');
});

module.exports = router;
