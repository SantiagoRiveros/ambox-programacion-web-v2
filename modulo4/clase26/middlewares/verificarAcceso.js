function verificarAcceso(req, res, next) {
  const token = req.headers.authorization;

  if (token !== "mi-token-secreto") {
    return res.status(401).json({
      mensaje: "No tenes autorizacion",
    });
  }

  next();
}

module.exports = verificarAcceso;
