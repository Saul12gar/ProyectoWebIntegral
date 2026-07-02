const mongoose = require("mongoose");

// Aquí es donde definimos "entradaSchema"
const entradaSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  juego: { type: mongoose.Schema.Types.ObjectId, ref: "Juego", required: true },
  estado: {
    type: String,
    enum: ["Pendiente", "Jugando", "Completado", "Abandonado"],
    default: "Pendiente",
  },
  fechaActualizacion: { type: Date, default: Date.now },
});

// Y aquí abajo lo utilizamos
module.exports = mongoose.model("EntradaCatalogo", entradaSchema);
