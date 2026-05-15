const mysql = require('mysql');

const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'movietime'
});

conexion.connect((error) => {
  if (error){
    console.error('error en la conexión');
    return;
  }
  console.log('conexión exitosa');
});

module.exports = conexion;