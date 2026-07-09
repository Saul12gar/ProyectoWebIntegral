const mongoose = require("mongoose");

const juegoSchema = new mongoose.Schema({
  apiId: { type: String, required: true, unique: true }, // ID que nos dará CheapShark
  titulo: { type: String, required: true },
  genero: { type: String, default: "N/A" },
  plataforma: { type: String, default: "PC" },
  portadaUrl: { type: String },
});

module.exports = mongoose.model("Juego", juegoSchema);
