const express = require('express');
const router = express.Router();
const conexion = require('./database/db');

router.get('/', (req, res) => {
  res.send('Hello LordDark, Welcome to WebServer');
})

router.get('/desarrollador', (req, res) => {
  res.send('Viva la TIA');
})

router.get('/carrera', (req, res) => {
  res.render('index');
})


module.exports = router;