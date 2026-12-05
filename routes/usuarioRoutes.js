const express = require('express');
const router = express.Router();
const { verifyAuth } = require('../middlewares/sessao');
const { UsuarioApiController } = require('../controllers/usuarioController');
const bcrypt = require('bcryptjs');

const { validar } = require('../middlewares/validacao');
const { cadastroUsuarioSchema, atualizarUsuarioSchema } = require('../middlewares/schemas/usuarioSchema');


router.post('/usuario/cadastro', validar(cadastroUsuarioSchema), UsuarioApiController.criar);

router.get('/usuario/:username',
verifyAuth,
UsuarioApiController.buscarById);

router.put('/usuario/:username',
verifyAuth, validar(atualizarUsuarioSchema),
UsuarioApiController.atualizar);

router.delete('/usuario/:username',
verifyAuth, 
UsuarioApiController.deletar);

//testes
router.get('/hello', verifyAuth, (req, res) => {
    res.json("Hello world, "+ req.session.user.username + "!");
});
router.get('/verusuarios', UsuarioApiController.listar);
//router.get('/usuario', verifyAuth, requireRole(['admin']), UsuarioApiController.listar);
//router.get('/aluno', verifyAuth, requireRole(['admin']), UsuarioApiController.listarAlunos);
//router.get('/docente', verifyAuth, requireRole(['admin']), UsuarioApiController.listarDocentes);
//router.get('/admin', verifyAuth, requireRole(['admin']), UsuarioApiController.listarAdmins);

module.exports = router;
