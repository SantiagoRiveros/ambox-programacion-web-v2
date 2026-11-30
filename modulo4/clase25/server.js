// Importamos Express
const express = require("express");

// Declaramos la app
const app = express();

// Declaramos el puerto
const PORT = 3001;

// Middleware para interpretar JSON
app.use(express.json());

// Base de datos simulada
const peliculas = [
  {
    id: 1,
    titulo: "Matrix",
    director: "Lana Wachowski",
    anio: 1999,
    genero: "Ciencia ficción",
    vista: true,
  },
  {
    id: 2,
    titulo: "Interestelar",
    director: "Christopher Nolan",
    anio: 2014,
    genero: "Ciencia ficción",
    vista: false,
  },
  {
    id: 3,
    titulo: "El padrino",
    director: "Francis Ford Coppola",
    anio: 1972,
    genero: "Drama",
    vista: true,
  },
  {
    id: 4,
    titulo: "Pulp Fiction",
    director: "Quentin Tarantino",
    anio: 1994,
    genero: "Crimen",
    vista: false,
  },
  {
    id: 5,
    titulo: "Titanic",
    director: "James Cameron",
    anio: 1997,
    genero: "Romance",
    vista: true,
  },
];

// Aca vamos a definir las rutas

// Ruta para consultar nuestra coleccion de peliculas
// Ejemplo query: GET http://localhost:3001/peliculas?genero=Ciencia%20ficcion
app.get("/peliculas", (req, res) => {
  let resultado = peliculas;

  const genero = req.query.genero;
  const anio = req.query.anio;

  if (genero) {
    resultado = peliculas.filter(
      (pelicula) => pelicula.genero.toLowerCase() === genero.toLowerCase(),
    );
  }

  if (anio) {
    resultado = resultado.filter((pelicula) => pelicula.anio === Number(anio));
  }

  if (!resultado.length) {
    return res.send("Pelicula no encontrada con estos parametros");
  }
  res.json(resultado);
});

// Endpoint para crear pelicula
app.post("/peliculas", (req, res) => {
  const { titulo, director, anio, genero } = req.body;

  if (!titulo || !director || !anio || !genero) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  const nuevaPelicula = {
    id: peliculas.length > 0 ? peliculas[peliculas.length - 1].id + 1 : 1,
    titulo,
    director,
    anio: Number(anio),
    genero,
    vista: false,
  };

  peliculas.push(nuevaPelicula);

  res.status(201).json(nuevaPelicula);
});

// Modificar la pelicual
app.put("/peliculas/:id", (req, res) => {
  const id = Number(req.params.id);

  const pelicula = peliculas.find((p) => p.id === id);

  if (!pelicula) {
    return res.status(404).json({
      mensaje: "Pelicula no encontrada",
    });
  }

  const { titulo, director, anio, genero, vista } = req.body;

  if (!titulo || !director || !anio || !genero || !vista) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  pelicula.titulo = titulo;
  pelicula.director = director;
  pelicula.anio = Number(anio);
  pelicula.genero = genero;
  pelicula.vista = vista;

  res.json(pelicula);
});

// Endpoint para eliminar una pelicula:
app.delete("/peliculas/:id", (req, res) => {
  const id = Number(req.params.id);

  const indice = peliculas.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({
      mensaje: "Pelicula no encontrada",
    });
  }

  peliculas.splice(indice, 1);

  res.json({
    mensaje: "Pelicula eliminada con exito",
  });
});

// Aca "Levantamos" el servidor para que se quede corriendo
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
