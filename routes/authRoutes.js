const express = require('express');
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true}));

router.use(session({
  secret: 'senha_exemplo',          
  resave: false,                      // It don't saves unchanged sessions
  saveUninitialized: false,           // It don't stores empty sessions
  cookie: { maxAge: 60000 }           
}));

const verifyAuth = (req, res, next) => {
  if(!req.session.user) {
    res.status(401).json("Acesso negado. Você deve fazer o login.");
  };
  next();
};

const { UsuarioApiController } = require('../controllers/usuarioController');
const { LoginController } = require('../controllers/loginController');
const { cadastroUsuarioSchema, loginSchema} = require('../middlewares/schemas/usuarioSchema');

router.post('/cadastro', validar(cadastroUsuarioSchema), UsuarioApiController.criar);
router.post('/login', validar(loginSchema), LoginController.login);
router.post('/logout', verifyJWT, LoginController.logout);
