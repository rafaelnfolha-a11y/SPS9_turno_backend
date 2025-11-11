const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./config/db');
const turnosRouter = require('./routes/turnos');
const pendenciasRouter = require('./routes/pendencias');
const usuariosRouter = require('./routes/usuarios');
const adminRouter = require('./routes/admin');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/turnos', turnosRouter);
app.use('/api/pendencias', pendenciasRouter);
app.use('/api/usuarios', usuariosRouter);
app.use('/api/admin', adminRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`SPS9_turno backend running on port ${PORT}`);
});
