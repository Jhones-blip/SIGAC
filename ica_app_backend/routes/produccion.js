const express = require('express');
const router = express.Router();
const pool = require('../db');
const authenticateToken = require('../middleware/auth');

// Ruta para guardar un registro de producción
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { finca_id, fecha, galpones } = req.body;

    // Validar que los datos requeridos estén presentes
    if (!finca_id || !fecha || !galpones) {
      return res.status(400).json({ error: "Faltan datos requeridos" });
    }

    // Insertar cada galpón en la base de datos
    for (const galpon of galpones) {
      const query = `
        INSERT INTO registros_produccion (
            finca_id, fecha, galpon, tipo_produccion, num_gallinas, raza, semanas_vida,
            alimento, gramos_alimento, huevos_semana, peso_promedio, material,
            comederos_tipo, comederos_cantidad, bebederos_tipo, bebederos_cantidad,
            metros_cuadrados, sistema_galpon, destino, tipo_venta, tipo_panal,
            precio_panal, precio_libra
        )
        VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23
        )
        `;


      const values = [
        finca_id,
        fecha,
        galpon.galpon_num, // Número de galpón (1, 2, 3, etc.)
        galpon.tipo_produccion,
        galpon.num_gallinas,
        galpon.raza,
        galpon.semanas_vida,
        galpon.alimento,
        galpon.gramos_alimento,
        galpon.huevos_semana || null, // NULL si no aplica
        galpon.peso_promedio || null, // NULL si no aplica
        galpon.material,
        galpon.comederos.tipo,
        galpon.comederos.cantidad,
        galpon.bebederos.tipo,
        galpon.bebederos.cantidad,
        galpon.metros_cuadrados,
        galpon.sistema_galpon,
        galpon.destino,
        galpon.tipo_venta || null, // NULL si no aplica
        galpon.tipo_panal || null, // NULL si no aplica
        galpon.precio_panal || null, // NULL si no aplica
        galpon.precio_libra || null // NULL si no aplica
      ];

      await pool.query(query, values);
    }

    res.status(201).json({ message: "Registro de producción guardado exitosamente" });
  } catch (err) {
    console.error("Error al guardar registro de producción:", err);
    res.status(500).json({ error: "Error al guardar registro de producción", details: err.message });
  }
});

module.exports = router;
