const express = require('express');
const router = express.Router();
const pool = require('../db');
const authenticateToken = require('../middleware/auth');

// Obtener todas las fincas (sin cambios)
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id, nombre, propietario, municipio, vereda, telefono, correo,
        tamano_produccion, num_galpones, antiguedad_finca, antiguedad_produccion,
        tipo_produccion, num_total_gallinas, registro_poes, cuadro_vacunacion, medidas_sanitarias,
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

// Registrar nueva finca (corregido según la estructura de tu tabla)
router.post("/", authenticateToken, async (req, res) => {
  try {
    console.log("Datos recibidos en el backend:", req.body);
    // Extrae los datos del cuerpo de la solicitud
    const {
      nombreFinca: nombre,
      nombrePropietario: propietario,
      municipio,
      veredas: vereda,
      telefono,
      correo,
      tamanoProduccion: tamano_produccion,
      numGalpones: num_galpones,
      antiguedadFinca: antiguedad_finca,
      antiguedadProduccion: antiguedad_produccion,
      tipoProduccion: tipo_produccion,
      numTotalGallinas: num_total_gallinas,
      registroPOES: registro_poes,
      cuadroVacunacion: cuadro_vacunacion,
      medidasSanitarias: medidas_sanitarias,
      ubicacion
    } = req.body;
    // Verifica que las coordenadas existan
    if (!ubicacion || !ubicacion.coordinates || ubicacion.coordinates.length !== 2) {
      return res.status(400).json({ error: "Coordenadas de ubicación inválidas" });
    }
    // Consulta SQL con el orden correcto de columnas (según tu tabla)
    const query = `
      INSERT INTO fincas (
        nombre, propietario, municipio, vereda, telefono, correo,
        tamano_produccion, num_galpones, antiguedad_finca, antiguedad_produccion,
        tipo_produccion, num_total_gallinas, registro_poes, cuadro_vacunacion,
        medidas_sanitarias, ubicacion
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15,
        ST_GeogFromText('SRID=4326;POINT(' || $16 || ' ' || $17 || ')')
      )
      RETURNING *;
    `;
    // Valores en el orden correcto
    const values = [
      nombre,
      propietario,
      municipio,
      vereda,
      telefono,
      correo,
      tamano_produccion,
      num_galpones,
      antiguedad_finca,
      antiguedad_produccion,
      tipo_produccion,
      num_total_gallinas,
      registro_poes,
      cuadro_vacunacion,
      medidas_sanitarias,
      ubicacion.coordinates[0], // longitud
      ubicacion.coordinates[1]  // latitud
    ];
    // Ejecuta la consulta
    const result = await pool.query(query, values);
    res.status(201).json({
      message: "Finca registrada exitosamente",
      finca: result.rows[0]
    });
  } catch (err) {
    console.error("Error detallado:", err);
    res.status(500).json({
      error: "Error registrando finca",
      details: err.message,
      code: err.code
    });
  }
});

// Eliminar una finca (ruta DELETE)
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Intentando eliminar finca con ID:", id); // Log para depuración
    await pool.query("DELETE FROM fincas WHERE id = $1", [id]);
    res.status(200).json({ message: "Finca eliminada exitosamente" });
  } catch (err) {
    console.error("Error al eliminar finca:", err);
    res.status(500).json({ error: "Error eliminando finca", details: err.message });
  }
});

module.exports = router;  // <-- Solo esto al final
