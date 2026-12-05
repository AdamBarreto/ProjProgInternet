const express = require('express');
const router = express.Router();
const {verifyAuth} = require('../middlewares/sessao');

router.get('/cadastro', (req, res) => {
    res.render('cadastro');
});
router.get('/index', (req, res) => {
    res.render('index');
})
router.get('/login', (req, res) => {
    res.render('login');
});
router.get('/desempenho', verifyAuth, (req, res) => {
    res.render('desempenho');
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
router.get('/scores', verifyAuth, (req, res) => {
    res.render('scores');
});

module.exports = router;
