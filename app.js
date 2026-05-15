const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.use('/', require('./router'));

app.listen(3000, () => {
  console.log('Servidor ejecutándose en el puerto http://127.0.0.1:3000');
});