const express = require("express");
const router = express.Router();
const Comentario = require("../models/Comentario");
const auth = require("../middleware/auth");

// Obtener todos los comentarios de un juego
router.get("/:apiId", auth, async (req, res) => {
  try {
    const comentarios = await Comentario.find({ apiId: req.params.apiId })
      .populate("usuario", "email avatarUrl") // Traemos el email para mostrar el autor
      .sort({ fecha: -1 }); // Ordenamos del más reciente al más antiguo

    res.json(comentarios);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error cargando el foro");
  }
});

// Publicar un nuevo mensaje
router.post("/:apiId", auth, async (req, res) => {
  try {
    const { texto } = req.body;

    if (!texto || texto.trim() === "") {
      return res.status(400).json({ msg: "El mensaje no puede estar vacío" });
    }

    let nuevoComentario = new Comentario({
      usuario: req.usuario.id,
      apiId: req.params.apiId,
      texto: texto,
    });

    await nuevoComentario.save();

    nuevoComentario = await Comentario.findById(nuevoComentario._id).populate(
      "usuario",
      "email avatarUrl",
    );

    res.json(nuevoComentario);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error publicando el mensaje");
  }
});

module.exports = router;
