const express = require('express');
const router = express.Router();
const conexion = require('./database/db');

router.get('/', (req, res) => {
  conexion.query("SELECT * FROM peliculas", (error, results) => {
    if(error){
      console.error("no se pueden acceder a los datos");
    }else{
      res.render("index",{peliculas: results});
    }
  });
});

router.get('/desarrollador', (req, res) => {
  res.send('Michael Alexander Sánchez Siesquén');
});

router.get('/carrera', (req, res) => {
  res.render('index');
});

router.get('/create', (req, res) => {
  res.render('create');
});

router.get('/edit', (req, res) => {
  res.render('edit');
});

module.exports = router;