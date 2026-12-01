const UsuarioService = require('./usuarioService')
const bcrypt = require('bcrypt');

const AuthService = {
    login : async (username, senha) => {
        const usuario = await UsuarioService.buscarById(username)
        if (!usuario || !usuario.senhaHash) {
            const error = new Error('Usuário ou senha inválidos');
            error.status = 401;
            throw error;
        }

        const isMatch = await bcrypt.compare(senha, usuario.senhaHash);
        if (!isMatch) {
            const error = new Error('Usuário ou senha inválidos');
            error.status = 401;
            throw error;
        }

        //usuário da sessão
        const user = { username: usuario.username, role: usuario.role };
        return user;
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