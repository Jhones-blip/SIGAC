// Endpoint para registrar usuarios (solo admins)
router.post("/register",  authenticateToken, async (req, res) => {
  try {
    console.log("Datos recibidos para registro:", req.body); // Log 1: Datos recibidos
    const { username, password, rol } = req.body;
    const registradoPor = req.user.username; // Asumimos que el middleware de autenticación agrega req.user
    console.log("Usuario que registra:", req.user?.username); // Log 2: ¿Quién registra?

    // Verificar que el usuario actual sea admin
    if (req.user.rol !== 'admin') {
    console.log("Error: Solo admins pueden registrar usuarios"); // Log 3: Permisos
      return res.status(403).json({ error: "Solo los administradores pueden registrar usuarios" });
    }

    // Hash de la contraseña
    const hash = await bcrypt.hash(password, 10);
    console.log("Hash generado:", hash); // Log 4: Hash generado

    // Guardar en la BD
    const result = await pool.query(
      "INSERT INTO usuarios (username, password_hash, rol, registrado_por) VALUES ($1, $2, $3, $4) RETURNING id",
      [username, hash, rol, registradoPor]
    );
    console.log("Usuario registrado en BD:", result.rows[0].id); // Log 5: Éxito en BD

    res.status(201).json({ id: result.rows[0].id, message: "Usuario registrado exitosamente" });
  } catch (err) {
    console.error("Error en registro:", err); // Log 6: Error detallado
    res.status(500).json({ error: "Error registrando usuario" });
  }
});
