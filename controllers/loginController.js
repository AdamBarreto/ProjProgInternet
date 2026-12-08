const AuthService = require('../services/authService')

const LoginController = {
    login : async (req, res) => {
        const dados = req.body;
        // {username, role}
        req.session.user = await AuthService.login(dados.username, dados.senha)
        res.status(200).redirect('/index');
    },

    logout : async (req, res, next) => {
        try {
            await AuthService.logout(req);
            res.clearCookie('connect.sid');
            res.redirect('/login');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = LoginController;