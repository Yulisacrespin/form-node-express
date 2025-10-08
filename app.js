const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const { sequelize } = require('./models');
const personasRoutes = require('./routes/personas');

const app = express();
const PORT = 3000;

// Configuración de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Rutas
app.use('/', personasRoutes);

// Sincronizar base de datos y arrancar servidor
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Error al sincronizar la base de datos:', err);
});
