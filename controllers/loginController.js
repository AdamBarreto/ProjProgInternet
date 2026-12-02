const AuthService = require('../services/authService')

const LoginController = {
    login : async (req, res) => {
        const dados = req.body;
        console.log(dados);
        const { username, role } = await AuthService.login(dados.username, dados.senha)
        
        req.session.user = { username, role };
        console.log(req.session.user);
        
        res.status(200).redirect('/index');
    },

    logout : async (req, res) => {
        AuthService.logout();
        res.status(200).redirect('/login');
    }
}

module.exports = LoginController;