// Importamos Express
const express = require("express");
const logger = require("./middlewares/logger");
const verificarAcceso = require("./middlewares/verificarAcceso");

// Declaramos la app
const app = express();

// Declaramos el puerto
const PORT = 3001;

// Middleware para interpretar JSON
app.use(express.json());

// Registramos el middleware del logger
app.use(logger);

// Aca importamos las rutas
const peliculasRouter = require("./routes/peliculas.routes");

// Ruta principal
app.get("/", (req, res) => {
  res.send("API de películas funcionando");
});

// Conectamos las rutas
app.use("/peliculas", peliculasRouter);

// Ruta de prueba para mostrar el uso de verificarAcceso
app.get("/privado", verificarAcceso, (req, res) => {
  res.json({
    mensaje: "Accediste correctamente",
  });
});

// Aca "Levantamos" el servidor para que se quede corriendo
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
