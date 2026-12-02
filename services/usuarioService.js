const UsuarioRepositorio = require('../models/usuarios/usuarioRepositorio');
const bcrypt = require('bcryptjs');

const UsuarioService = {

    criar : async (usuario) => {
        await UsuarioRepositorio.criar(
            usuario.nome,
            usuario.username,
            usuario.email,
            usuario.senha,
            usuario.role
        );   
        return {username: usuario.username, role: usuario.role}
    },

    hashSenha : async (senha) => {
        const saltRounds = 10;
        const senhaHash = bcrypt.hash(senha, saltRounds);
        return senhaHash;
    },

    buscarById : async (username) => {
        const usuario = await UsuarioRepositorio.buscarById(username);
        return usuario
    },

    atualizar : async (username, usuario) => {
        const usuarioAtualizado = await UsuarioRepositorio.atualizar(
            usuario.nome,
            usuario.email,
            usuario.senha,
            username
        );
        return usuarioAtualizado
    },

    listar : async () => {
        const usuarios = await UsuarioRepositorio.listar();
        return usuarios
    },
    listarAlunos : async () => {
        const alunos = await UsuarioRepositorio.listarAlunos();
        return alunos
    },
    listarDocentes : async () => {
        const docentes = await UsuarioRepositorio.listarDocentes();
        return docentes
    },

    listarAdmins : async () => {
        return UsuarioRepositorio.listarAdmins();
    },

    deletar : async (username) => {
        const resultado = await UsuarioRepositorio.deletar(username)
        return resultado
    }
}

module.exports = UsuarioService;