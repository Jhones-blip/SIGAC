// routes/index.js
const express = require("express");
const router = express.Router();
const pool = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authenticateToken = require('../middleware/auth');


// Ruta de login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;  // <-- Cambiado de username a email

    // Buscar usuario en la BD por correo
    const result = await pool.query(
      "SELECT * FROM usuarios WHERE correo = $1",  // <-- Cambiado de username a correo
      [email]  // <-- Cambiado de username a email
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ error: "Correo o contraseña incorrectos" });
    }

    const user = result.rows[0];

    // Validar contraseña (con bcrypt)
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(400).json({ error: "Correo o contraseña incorrectos" });
    }

    // Crear token JWT (incluyendo todos los campos relevantes)
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        rol: user.rol,
        correo: user.correo,      // <-- Incluyendo correo en el token
        cedula: user.cedula,      // <-- Incluyendo cédula en el token
        telefono: user.telefono  // <-- Incluyendo teléfono en el token
      },
      "mi_secreto",
      { expiresIn: "1h" }
    );

    // Respuesta con el token y datos básicos del usuario
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        rol: user.rol,
        correo: user.correo,
        cedula: user.cedula,
        telefono: user.telefono
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en el servidor" });
  }
});


// Ruta para registrar usuarios
router.post("/register", authenticateToken, async (req, res) => {
  try {
    // Extrae todos los campos del cuerpo de la solicitud
    const { username, password, rol, correo, cedula, telefono } = req.body;

    // Verifica que el usuario sea admin
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ error: "Solo admins pueden registrar usuarios" });
    }

    // Valida que todos los campos requeridos estén presentes
    if (!username || !password || !rol || !correo || !cedula || !telefono) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    // Hashea la contraseña
    const hash = await bcrypt.hash(password, 10);

    // Inserta el nuevo usuario en la base de datos (incluyendo los nuevos campos)
    const result = await pool.query(
      `
      INSERT INTO usuarios
      (username, password_hash, rol, correo, cedula, telefono, registrado_por, creado_en)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
      RETURNING id, username, correo, cedula, telefono, rol
      `,
      [username, hash, rol, correo, cedula, telefono, req.user.username]
    );

    // Responde con los datos del usuario registrado (sin la contraseña)
    res.status(201).json({
      message: "Usuario registrado exitosamente",
      user: result.rows[0]
    });
  } catch (err) {
    console.error("Error al registrar usuario:", err);
    // Maneja errores específicos (ej: violación de restricción única)
    if (err.code === '23505') { // Código de error para violación de restricción única
      return res.status(400).json({ error: "El nombre de usuario, correo o cédula ya están en uso" });
    }
    res.status(500).json({ error: "Error registrando usuario" });
  }
});


module.exports = router;
