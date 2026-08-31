const express = require("express");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const pool = require("./src/database/connection.js");

const telefonosRoute = require("./src/routes/telefonosRoute.js");
const botonesRoute = require("./src/routes/botonesRoute.js");
const adminRoute = require("./src/routes/adminRoute.js");

const app = express();
const port = Number(process.env.PORT) || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Origin",
      "X-Requested-With",
      "Content-Type",
      "Accept",
      "Authorization",
    ],
    credentials: true,
  })
);

app.use(cookieParser());

app.use("/api/botones", botonesRoute);
app.use("/api/telefonos", telefonosRoute);
app.use("/api/login", adminRoute);

app.listen(port, "0.0.0.0", () => {
  console.log(`Centro de Sistemas de Salud API listening on port ${port}`);
  // Crear user admin si no existe
  (async () => {
    try {
      const [rows] = await pool.query(
        "SELECT COUNT(*) AS count FROM usuario WHERE username = ?",
        ["admin"]
      );  
      if (rows[0].count === 0) {
        const bcrypt = require("bcrypt");
        const hashedPassword = await bcrypt.hash("admin", 10);
        await pool.query(
          "INSERT INTO usuario (username, password_hash) VALUES (?, ?)",
          ["admin", hashedPassword]
        );
        console.log("Usuario admin creado con contraseña por defecto 'admin'.");
      }
    } catch (error) {
      console.error("Error al verificar/crear el usuario admin:", error);
    }
  })();
});
