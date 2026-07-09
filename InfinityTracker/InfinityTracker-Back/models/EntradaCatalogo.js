const mongoose = require("mongoose");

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
  horasCompletado: { type: Number, default: 0 }, // NUEVO CAMPO (RF-04)
  fechaActualizacion: { type: Date, default: Date.now },
});

module.exports = mongoose.model("EntradaCatalogo", entradaSchema);
