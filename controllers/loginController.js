const AuthService = require('../services/authService')

const LoginController = {
    login : async (req, res) => {
        const dados = req.body
        const { username, role } = await AuthService.login(dados.username, dados.senha)
        req.session.user = { username, role }
        res.status(200).redirect('/index');
    },

    logout : async (req, res) => {
        AuthService.logout();
        res.status(200).redirect('/login');
    }
}

module.exports = LoginController;