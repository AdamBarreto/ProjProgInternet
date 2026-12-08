const express = require('express');
const session = require('express-session');
const app = express();
const path = require('path');
app.use(
    session({
        secret: "troque-esta-chave",
        resave: false,
        saveUninitialized: false,
        cookie: { maxAge: 1000 * 60 * 10 }, // 10 minutos
    })
);

app.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));
app.use("/public", express.static("public"));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const authRoutes = require('./routes/authRoutes.js');
app.use(authRoutes);

const questaoRoutes = require('./routes/questaoRoutes.js');
app.use('/usuario/:id/questoes', questaoRoutes);

const resultadoRoutes = require('./routes/resultadoRoutes.js');
app.use('/usuario/:id', resultadoRoutes);

const quizRouter = require('./routes/quizRoutes.js');
app.use('/usuario/:id/quizzes', quizRouter);

const usuariosRoutes = require('./routes/usuarioRoutes');
app.use(usuariosRoutes);

const pagesSiteRoutes = require('./routes/pagesSiteRoutes.js');
app.use(pagesSiteRoutes);

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || 500;
    if (status >= 500) {
        console.error(err);
    }

    res.status(status).json({ erro: err.message });
});

app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000')
});