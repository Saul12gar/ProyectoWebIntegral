const express = require("express");
const router = express.Router();
const Juego = require("../models/Juego");
const EntradaCatalogo = require("../models/EntradaCatalogo");
const auth = require("../middleware/auth");

// 1. Obtener Catálogo General DESDE CheapShark
// 1. Obtener Catálogo General DESDE CheapShark (Masivo)
router.get('/', auth, async (req, res) => {
  try {
    // CheapShark limita a 60 juegos por página.
    // Vamos a pedir las páginas 0, 1, 2 y 3 al mismo tiempo para traer hasta 240 ofertas de golpe.
    const paginas = [0, 1, 2, 3];
    
    // Disparamos todas las peticiones en paralelo para no hacer esperar al usuario
    const peticiones = paginas.map(page =>
      fetch(`https://www.cheapshark.com/api/1.0/deals?storeID=1&sortBy=Deal%20Rating&pageSize=60&pageNumber=${page}`)
        .then(res => res.json())
    );

    // Esperamos a que todas las páginas terminen de descargar
    const resultadosMultiples = await Promise.all(peticiones);

    // Unimos los 4 arreglos de páginas en una sola lista gigante
    const csData = resultadosMultiples.flat();

    // Consultamos tu biblioteca local para bloquear el botón de los que ya tienes
    const progresos = await EntradaCatalogo.find({ usuario: req.usuario.id }).populate('juego');
    const juegosEnBiblioteca = progresos
      .filter(p => p.juego !== null) 
      .map(p => p.juego.apiId);

    // Formateamos los datos. 
    // Usamos un Set para asegurar que no haya juegos repetidos en nuestra lista final.
    const juegosUnicos = [];
    const idsProcesados = new Set();

    csData.forEach(deal => {
      if (!idsProcesados.has(deal.gameID)) {
        idsProcesados.add(deal.gameID);
        juegosUnicos.push({
          apiId: deal.gameID,
          titulo: deal.title,
          portadaUrl: deal.thumb,
          genero: 'N/A', 
          plataforma: 'PC', 
          enBiblioteca: juegosEnBiblioteca.includes(deal.gameID)
        });
      }
    });

    res.json(juegosUnicos);
  } catch (error) {
    console.error("Error con CheapShark:", error);
    res.status(500).send('Error obteniendo catálogo masivo de CheapShark');
  }
});

// 2. Obtener Mi Biblioteca Personal (Sin cambios lógicos)
router.get("/biblioteca", auth, async (req, res) => {
  try {
    const miBiblioteca = await EntradaCatalogo.find({
      usuario: req.usuario.id,
    }).populate("juego");
    res.json(miBiblioteca);
  } catch (error) {
    res.status(500).send("Error obteniendo biblioteca");
  }
});

// 3. Agregar un juego a Mi Biblioteca
router.post("/agregar", auth, async (req, res) => {
  try {
    const { apiId, titulo, genero, plataforma, portadaUrl } = req.body;

    // A. Revisar si alguien más ya había guardado este juego localmente
    let juegoLocal = await Juego.findOne({ apiId });
    if (!juegoLocal) {
      juegoLocal = new Juego({ apiId, titulo, genero, plataforma, portadaUrl });
      await juegoLocal.save();
    }

    // B. Revisar si el usuario actual ya lo tiene en su biblioteca
    let entrada = await EntradaCatalogo.findOne({
      usuario: req.usuario.id,
      juego: juegoLocal._id,
    });
    if (entrada) {
      return res.status(400).json({ msg: "El juego ya está en tu biblioteca" });
    }

    // C. Crear la relación
    entrada = new EntradaCatalogo({
      usuario: req.usuario.id,
      juego: juegoLocal._id,
      estado: "Pendiente",
    });

    await entrada.save();
    res.json(entrada);
  } catch (error) {
    console.error("Error agregando:", error);
    res.status(500).send("Error al agregar a la biblioteca");
  }
});

// 4. Actualizar el progreso y las horas 
router.put('/progreso', auth, async (req, res) => {
  try {
    const { juegoId, estado, horasCompletado } = req.body;
    let entrada = await EntradaCatalogo.findOne({ usuario: req.usuario.id, juego: juegoId });

    if (!entrada) return res.status(404).json({ msg: 'Juego no encontrado en tu biblioteca' });

    if (estado) entrada.estado = estado;
    
    // Si envían horas y el juego está completado, las guardamos
    if (horasCompletado !== undefined) {
      entrada.horasCompletado = horasCompletado;
    }

    entrada.fechaActualizacion = Date.now();
    await entrada.save();

    res.json(entrada);
  } catch (error) {
    res.status(500).send('Error actualizando progreso');
  }
});

module.exports = router;
