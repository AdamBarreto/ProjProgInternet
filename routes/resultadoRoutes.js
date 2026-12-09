const express = require('express');
const router = express.Router({ mergeParams: true });

const { ResultadoApiController } = require('../controllers/resultadoController');
const { verifyAuth, requireRole } = require('../middlewares/sessao');
const { validar } = require('../middlewares/validacao');
const { resultadoSchema } = require('../middlewares/schemas/resultadoSchema');

router.use(verifyAuth, requireRole('aluno'), (req, res, next) => {
    req.user = req.session.user;
    next();
});

router.post('/quizzes/:idQuiz', validar(resultadoSchema), ResultadoApiController.criar);

module.exports = router;
