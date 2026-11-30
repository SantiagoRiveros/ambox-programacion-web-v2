function logger(req, res, next) {
  console.log("Nueva peticion recibida");
  console.log("Metodo:", req.method);
  console.log("URL:", req.url);
  console.log("Fecha:", new Date().toLocaleString());
  console.log("----------------------------------");

  next();
}

module.exports = logger;
