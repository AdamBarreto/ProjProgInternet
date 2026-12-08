const verifyAuth = (req, res, next) => {
  if(!req.session.user) {
    return res.status(401).json("Acesso negado. Você deve fazer o login.");
  };
  next();
};

const requireRole = (role) => (req, res, next) => {
  if(req.session.user.role !== role) {
    return res.status(403).send("Acesso negado para este perfil.");
  }
  next();
};

module.exports = {verifyAuth, requireRole}