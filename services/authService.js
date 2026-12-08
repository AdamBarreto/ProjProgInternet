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

        const isMatch = await bcrypt.compare(senha, usuario.senhahash);
        if (!isMatch) {
            const error = new Error('Usuário ou senha inválidos');
            error.status = 401;
            throw error;
        }

        //usuário da sessão
        return { username: usuario.username, role: usuario.role };
    },

    logout : (req) => {
        return new Promise((resolve, reject) => {
            req.session.destroy(error => {
                if (error) {
                    return reject(error);
                }

                resolve();
            });
        });
    }
}

module.exports = AuthService;