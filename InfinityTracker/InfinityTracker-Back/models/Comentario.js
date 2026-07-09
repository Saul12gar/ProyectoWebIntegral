const mongoose = require("mongoose");

const comentarioSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  apiId: {
    type: String,
    required: true,
  }, // Vinculamos el foro al ID de CheapShark
  texto: {
    type: String,
    required: true,
    trim: true,
  },
  fecha: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Comentario", comentarioSchema);
