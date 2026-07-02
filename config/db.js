require("dotenv").config();
const { Pool } = require("pg");
//Configuracion de la conexion
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});
//Exportamos el pool para usarlo en otros archivos
module.exports = pool;
