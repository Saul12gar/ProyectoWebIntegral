const mongoose = require('mongoose');

const juegoSchema = new mongoose.Schema({
  rawgId: { type: Number, required: true, unique: true }, // ID numérico de RAWG
  titulo: { type: String, required: true },
  genero: { type: String },
  plataforma: { type: String },
  portadaUrl: { type: String } // Imagen oficial del juego
});

module.exports = mongoose.model('Juego', juegoSchema);