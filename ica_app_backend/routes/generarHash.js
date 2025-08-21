const bcrypt = require('bcryptjs');
async function updateHash() {
  const newHash = await bcrypt.hash('jhones123', 10);
  console.log('Nuevo hash:', newHash);
  // Copia este hash y actualiza la base de datos manualmente:
  // UPDATE usuarios SET password_hash = '$2b$10$...' WHERE username = 'jhones';
}
updateHash();

