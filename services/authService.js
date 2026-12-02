const UsuarioService = require('./usuarioService')
const bcrypt = require('bcryptjs');

const AuthService = {
    login : async (username, senha) => {
        const usuario = await UsuarioService.buscarById(username)
        if (!usuario) {
            const error = new Error('Usuário não existe');
            error.status = 401;
            throw error;
        }

        const isMatch = await bcrypt.compare(senha, usuario.senha);
        if (!isMatch) {
            const error = new Error('Usuário ou senha inválidos');
            error.status = 401;
            throw error;
        }

        //usuário da sessão
        return { username: usuario.nome_usuario, role: usuario.role };
    },

    logout : (req, res) => {
        if (req.session.user) {
            req.session.destroy(err => {
                if (err) return res.json('Erro no logout');
                res.clearCookie('connect.sid');
            });
        } else {
            res.json('Não existe usuário logado na sessão');
        }
    }
}

module.exports = AuthService;