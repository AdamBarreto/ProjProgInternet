const verifyAuth = (req, res, next) => {
  if(!req.session.user) {
    return res.status(401).json("Acesso negado. Você deve fazer o login.");
  };
  next();
};

module.exports = { verifyAuth}