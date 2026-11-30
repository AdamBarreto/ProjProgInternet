const express = require('express');
const router = express.Router();

router.use(session({
  secret: 'your_secret_key',          
  resave: false,                      // It don't saves unchanged sessions
  saveUninitialized: false,           // It don't stores empty sessions
  cookie: { maxAge: 60000 }           
}));

const { UsuarioApiController } = require('../controllers/usuarioController');
const { LoginController } = require('../controllers/loginController');
const { cadastroUsuarioSchema, loginSchema} = require('../middlewares/schemas/usuarioSchema');

router.post('/cadastro', validar(cadastroUsuarioSchema), UsuarioApiController.criar);
router.post('/login', validar(loginSchema), LoginController.login);
router.post('/logout', verifyJWT, LoginController.logout);
