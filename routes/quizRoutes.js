const express = require('express');
const router = express.Router({ mergeParams: true });

const { QuizApiController } = require('../controllers/quizController');
const { validar } = require('../middlewares/validacao');
const { criarQuizSchema, adicionarQuestaoQuizSchema } = require('../middlewares/schemas/quizSchema');
const { verifyAuth, requireRole } = require('../middlewares/sessao');

router.use(verifyAuth, requireRole('docente'), (req, res, next) => {
    req.user = req.session.user;
    next();
});

router.post('/', QuizApiController.salvarCompleto);
router.post('/:idQuiz', QuizApiController.salvarCompleto);
router.get('/', QuizApiController.listarByDocente);
router.get('/:idQuiz', QuizApiController.buscarById);
router.post('/:idQuiz/deletar', QuizApiController.deletar);
router.delete('/:idQuiz', QuizApiController.deletar);
router.get('/:idQuiz/questoes', QuizApiController.listarQuestoes);
router.post('/:idQuiz/questoes', validar(adicionarQuestaoQuizSchema), QuizApiController.adicionarQuestao);
router.delete('/:idQuiz/questoes/:idQuestao', QuizApiController.removerQuestao);

module.exports = router;
