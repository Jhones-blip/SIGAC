const express = require('express');
const router = express.Router();
const pool = require('../db');
const authenticateToken = require('../middleware/auth');

// Obtener todas las fincas
router.get("/", async (req, res) => {  // <-- Sin middleware si es pública
  try {
    const result = await pool.query(`
      SELECT id, nombre, propietario, municipio, departamento,
             ST_X(ubicacion::geometry) as lng,
             ST_Y(ubicacion::geometry) as lat
      FROM fincas
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo fincas" });
  }
});


// Registrar nueva finca
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { nombre, propietario, municipio, departamento, ubicacion } = req.body;
    const registradoPor = req.user.username;

    // Convertir las coordenadas a formato ST_GeogFromText
    const query = `
      INSERT INTO fincas
      (nombre, propietario, ubicacion, municipio, departamento)
      VALUES
      ($1, $2, ST_GeogFromText('SRID=4326;POINT(' || $3 || ' ' || $4 || ')'), $5, $6)
      RETURNING *
    `;
    const result = await pool.query(query, [
      nombre,
      propietario,
      ubicacion.coordinates[0], // longitud (lng)
      ubicacion.coordinates[1], // latitud (lat)
      municipio,
      departamento
    ]);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error registrando finca", details: err.message });
  }
});

module.exports = router;
