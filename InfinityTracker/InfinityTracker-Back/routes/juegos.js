const express = require('express');
const router = express.Router();
const Juego = require('../models/Juego');
const EntradaCatalogo = require('../models/EntradaCatalogo');
const auth = require('../middleware/auth');

// 1. Obtener Catálogo General DESDE RAWG
router.get('/', auth, async (req, res) => {
  try {
    // Llamada a la API de RAWG (trae 20 juegos populares por defecto)
    const rawgRes = await fetch(`https://api.rawg.io/api/games?key=${process.env.RAWG_API_KEY}&page_size=20`);
    const rawgData = await rawgRes.json();

    // Consultamos tu biblioteca local para saber qué juegos ya agregaste
    const progresos = await EntradaCatalogo.find({ usuario: req.usuario.id }).populate('juego');
    const juegosEnBiblioteca = progresos.map(p => p.juego.rawgId);

    // Formateamos los datos de RAWG para el Frontend
    const catalogo = rawgData.results.map(game => {
      return {
        rawgId: game.id,
        titulo: game.name,
        portadaUrl: game.background_image,
        genero: game.genres.map(g => g.name).join(', '),
        plataforma: game.platforms.map(p => p.platform.name).join(', '),
        enBiblioteca: juegosEnBiblioteca.includes(game.id)
      };
    });

    res.json(catalogo);
  } catch (error) {
    console.error("Error con RAWG:", error);
    res.status(500).send('Error obteniendo catálogo de RAWG');
  }
});

// 2. Obtener Mi Biblioteca Personal (Igual que antes)
router.get('/biblioteca', auth, async (req, res) => {
  try {
    const miBiblioteca = await EntradaCatalogo.find({ usuario: req.usuario.id }).populate('juego');
    res.json(miBiblioteca);
  } catch (error) {
    res.status(500).send('Error obteniendo biblioteca');
  }
});

// 3. Agregar un juego de RAWG a Mi Biblioteca (Enfoque híbrido)
router.post('/agregar', auth, async (req, res) => {
  try {
    const { rawgId, titulo, genero, plataforma, portadaUrl } = req.body;

    // A. Revisar si alguien más ya había guardado este juego de RAWG en tu BD local
    let juegoLocal = await Juego.findOne({ rawgId });
    if (!juegoLocal) {
      // Si no existe, lo creamos en MongoDB
      juegoLocal = new Juego({ rawgId, titulo, genero, plataforma, portadaUrl });
      await juegoLocal.save();
    }

    // B. Revisar si el usuario actual ya lo tiene en su biblioteca
    let entrada = await EntradaCatalogo.findOne({ usuario: req.usuario.id, juego: juegoLocal._id });
    if (entrada) {
      return res.status(400).json({ msg: 'El juego ya está en tu biblioteca' });
    }

    // C. Crear la relación Usuario <-> Juego
    entrada = new EntradaCatalogo({ 
      usuario: req.usuario.id, 
      juego: juegoLocal._id, 
      estado: 'Pendiente'
    });
    
    await entrada.save();
    res.json(entrada);
  } catch (error) {
    console.error("Error agregando:", error);
    res.status(500).send('Error al agregar a la biblioteca');
  }
});

// 4. Actualizar el progreso (Igual que antes)
router.put('/progreso', auth, async (req, res) => {
  try {
    const { juegoId, estado } = req.body;
    let entrada = await EntradaCatalogo.findOne({ usuario: req.usuario.id, juego: juegoId });

    if (!entrada) return res.status(404).json({ msg: 'Juego no encontrado' });

    entrada.estado = estado;
    entrada.fechaActualizacion = Date.now();
    await entrada.save();
    res.json(entrada);
  } catch (error) {
    res.status(500).send('Error actualizando progreso');
  }
});

module.exports = router;