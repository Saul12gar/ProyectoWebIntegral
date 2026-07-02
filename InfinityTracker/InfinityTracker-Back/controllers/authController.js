const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Registro de un nuevo usuario
exports.registrar = async (req, res) => {
  try {
    const { email, password } = req.body;

    let usuario = await Usuario.findOne({ email });
    if (usuario) {
      return res.status(400).json({ msg: "El usuario ya existe" });
    }

    // Hashear la contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    usuario = new Usuario({ email, passwordHash });
    await usuario.save();

    // Crear y firmar el JWT
    const payload = { usuario: { id: usuario.id } };
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
      (err, token) => {
        if (err) throw err;
        res.status(201).json({ token });
      },
    );
  } catch (error) {
    console.error(error);
    res.status(500).send("Hubo un error en el servidor");
  }
};

// Inicio de sesión
exports.iniciarSesion = async (req, res) => {
  try {
    const { email, password } = req.body;

    let usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(400).json({ msg: "Credenciales inválidas" });
    }

    // Validar contraseña
    const passCorrecto = await bcrypt.compare(password, usuario.passwordHash);
    if (!passCorrecto) {
      return res.status(400).json({ msg: "Credenciales inválidas" });
    }

    // Si todo es correcto, firmar el JWT
    const payload = { usuario: { id: usuario.id } };
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      },
    );
  } catch (error) {
    console.error(error);
    res.status(500).send("Hubo un error en el servidor");
  }
};
