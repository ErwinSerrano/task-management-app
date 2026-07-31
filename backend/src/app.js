/**
 * Archivo principal de la aplicación backend
 * Configuración del servidor Express
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors()); // Permite que Angular se conecte
app.use(express.json()); // Permite recibir JSON

// Importar rutas
const taskRoutes = require('./routes/taskRoutes');

// Usar las rutas
app.use('/api/tasks', taskRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente' });
});

// Puerto
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor ejecutándose en http://localhost:${PORT}`);
});

module.exports = app;