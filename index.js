require("dotenv").config();
const express = require("express");
const pool = require("./config/db");

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint de prueba para verificar que conectó bien
app.get("/api/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");
    res.json({
      success: true,
      message: "¡Conectado a PostgreSQL en la nube exitosamente!",
      time: result.rows[0].current_time,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Error de conexión" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
