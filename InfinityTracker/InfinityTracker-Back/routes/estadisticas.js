const express = require("express");
const router = express.Router();
const EntradaCatalogo = require("../models/EntradaCatalogo");
const auth = require("../middleware/auth");

// Endpoint Analítico (API Propia)
router.get("/resumen", auth, async (req, res) => {
  try {
    const misJuegos = await EntradaCatalogo.find({
      usuario: req.usuario.id,
    }).populate("juego");

    // Variables de cálculo
    let horasTotales = 0;
    let completados = 0;
    let jugando = 0;
    let pendientes = 0;
    let abandonados = 0;

    // Motor de procesamiento de datos
    misJuegos.forEach((entrada) => {
      // Sumatoria de horas
      horasTotales += entrada.horasCompletado || 0;

      // Conteo por estados
      if (entrada.estado === "Completado") completados++;
      else if (entrada.estado === "Jugando") jugando++;
      else if (entrada.estado === "Pendiente") pendientes++;
      else if (entrada.estado === "Abandonado") abandonados++;
    });

    // Devolvemos un objeto JSON procesado al frontend
    res.json({
      totalJuegos: misJuegos.length,
      horasTotales,
      completados,
      jugando,
      pendientes,
      abandonados,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error calculando las estadísticas en el servidor");
  }
});

module.exports = router;
