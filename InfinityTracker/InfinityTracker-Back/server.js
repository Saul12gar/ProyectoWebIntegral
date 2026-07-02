const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Base de datos conectada correctamente"))
  .catch((err) => console.error("Error conectando a la base de datos:", err));

// Definición de Rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/juegos', require('./routes/juegos')); 

// Arrancar el servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor de InfinityTracker corriendo en el puerto ${PORT}`);
});
