const express = require('express');
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true}));

const { verifyAuth } = require('../middlewares/sessao');
const LoginController = require('../controllers/loginController');
const { validar } = require('../middlewares/validacao');
const { loginSchema } = require('../middlewares/schemas/usuarioSchema');



router.post('/login', validar(loginSchema), LoginController.login);
router.post('/logout', verifyAuth, LoginController.logout);

module.exports = router;