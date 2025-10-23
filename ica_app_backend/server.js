//server.js o mejor dicho, app.js
const express = require('express');
const cors = require('cors');
const app = express();

require('dotenv').config();
app.use(cors());

// Middleware para parsear JSON
app.use(express.json());

// Importar rutas
const indexRoutes = require("./routes/index");
const fincasRoutes = require('./routes/fincas');
const produccionRouter = require('./routes/produccion');



app.use('/api/fincas', fincasRoutes);
app.use("/api", indexRoutes);
app.use('/api/produccion', produccionRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
