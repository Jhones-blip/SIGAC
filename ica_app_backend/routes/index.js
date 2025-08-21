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
    const { username, password } = req.body;
    // Buscar usuario en la BD
    const result = await pool.query(
      "SELECT * FROM usuarios WHERE username = $1",
      [username]
    );
    if (result.rows.length === 0) {
      return res.status(400).json({ error: "Usuario no encontrado" });
    }
    const user = result.rows[0];
    // Validar contraseña (con bcrypt)
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(400).json({ error: "Contraseña incorrecta" });
    }
    // Crear token JWT (INCLUYENDO EL ROL)
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        rol: user.rol  // <-- asegurar de que la tabla usuarios tenga el campo "rol"
      },
      "mi_secreto",
      { expiresIn: "1h" }
    );
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en el servidor" });
  }
});

// Ruta para registrar usuarios (NUEVA)
router.post("/register", authenticateToken, async (req, res) => {
  try {
    const { username, password, rol } = req.body;
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ error: "Solo admins pueden registrar usuarios" });
    }
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO usuarios (username, password_hash, rol, registrado_por) VALUES ($1, $2, $3, $4) RETURNING id",
      [username, hash, rol, req.user.username]
    );
    res.status(201).json({ id: result.rows[0].id, message: "Usuario registrado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error registrando usuario" });
  }
});

module.exports = router;
