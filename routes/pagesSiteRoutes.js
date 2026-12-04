const express = require('express');
const router = express.Router();

router.get('/cadastro', (req, res) => {
    res.render('cadastro');
});
router.get('/index', (req, res) => {
    res.render('index');
})
router.get('/login', (req, res) => {
    res.render('login');
});
router.get('/desempenho', (req, res) => {
    res.render('desempenho');
});
router.get('/gerenciamento', (req, res) => {
    res.render('gerenciamento');
});
router.get('/opcoes', (req, res) => {
    res.render('opcoes');
});
router.get('/quiz', (req, res) => {
    res.render('quiz');
});
router.get('/scores', (req, res) => {
    res.render('scores');
});

module.exports = router;
