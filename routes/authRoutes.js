const express = require('express');
const session = require('express-session');
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true}));

const verifyAuth = (req, res, next) => {
  if(!req.session.user) {
    res.status(401).json("Acesso negado. Você deve fazer o login.");
  };
  next();
};

const LoginController = require('../controllers/loginController');
const { validar } = require('../middlewares/validacao');
const { loginSchema } = require('../middlewares/schemas/usuarioSchema');

router.post('/login', validar(loginSchema), LoginController.login);
router.post('/logout', verifyAuth, LoginController.logout);

module.exports = router;