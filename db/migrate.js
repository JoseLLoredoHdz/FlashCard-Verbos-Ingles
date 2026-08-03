require("dotenv").config();
const fs = require("fs");
const path = require("path");
const pool = require("../config/db");

async function runMigration() {
    try {
        // Leer el archivo SQL
        const sqlPath = path.join(__dirname, "init.sql");
        const sql = fs.readFileSync(sqlPath, "utf-8");

        console.log("Ejecutando migración en PostgreSQL...");

        // Ejecutar las sentencias SQL en la base de datos
        await pool.query(sql);

        console.log("Tabla 'verbs' creada correctamente!");
    } catch (error) {
        console.error("Error ejecutando la migración:", error);
    } finally {
        // Cerrar el pool para que el proceso finalice en la consola
        await pool.end();
    }
}

runMigration();