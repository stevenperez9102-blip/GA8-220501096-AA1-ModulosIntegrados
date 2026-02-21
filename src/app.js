require('dotenv').config();  // SIEMPRE arriba de todo
require('./config/db');

const clienteRoutes = require('./routes/clienteRoutes');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/clientes', clienteRoutes);


app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
