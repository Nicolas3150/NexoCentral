const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { getUser } = require("../controllers/admin.controller.js");

const SECRET = process.env.JWT_SECRET || "unsecretoseguro";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "otrosecretomuyseguro";

// En un sistema real, los refresh tokens se guardarían en una DB.
// Para este ejemplo, usaremos un objeto simple en memoria.
const refreshTokens = {};

router.post("/", async function (req, res) {
  const { username, password } = req.body;

  const user = await getUser(username);
  if (!user) {
    return res
      .status(401)
      .json({ message: "Usuario y/o contraseña incorrecto" });
  }
  if (!await bcrypt.compare(password, user.password_hash)) {
    return res
      .status(401)
      .json({ message: "Usuario y/o contraseña incorrecto" });
  }

  // --- Implementación de Refresh Token ---

  // 1. Crear el access token (corto)
  const accessToken = jwt.sign({ username }, SECRET, { expiresIn: "1h" }); // Cambiado a 1 hora

  // 2. Crear el refresh token (largo)
  // En un sistema real, este token sería un UUID y se guardaría con el usuario
  const refreshToken = jwt.sign({ username }, REFRESH_SECRET, {
    expiresIn: "7d",
  });

  // 3. Guardar el refresh token asociado al usuario
  refreshTokens[refreshToken] = username;

  // 4. Configurar el refresh token en una cookie segura HttpOnly
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true, // No puede ser accedida por JavaScript en el navegador
    secure: process.env.NODE_ENV === "production", // Solo se envía en HTTPS en producción
    sameSite: "strict", // Ayuda a prevenir ataques CSRF
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días en milisegundos
  });

  // 5. Devolver solo el access token al frontend
  res.status(200).json({ accessToken });
});

// Ruta para renovar el access token
router.post("/refresh", (req, res) => {
  const { refreshToken } = req.cookies;

  if (!refreshToken) {
    return res.status(401).json({ message: "No token proporcionado" });
  }

  // 1. Verificar si el refresh token está en nuestra "base de datos"
  if (!(refreshToken in refreshTokens)) {
    return res.status(403).json({ message: "Refresh token inválido" });
  }

  // 2. Verificar la validez del refresh token
  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    const newAccessToken = jwt.sign({ username: decoded.username }, SECRET, {
      expiresIn: "1h",
    });
    return res.status(200).json({ accessToken: newAccessToken });
  } catch (err) {
    return res
      .status(403)
      .json({ message: "Refresh token expirado o inválido" });
  }
});

// Ruta de logout
router.post("/logout", (req, res) => {
  const { refreshToken } = req.cookies;

  if (refreshToken) {
    // Eliminar el token del almacenamiento en memoria
    delete refreshTokens[refreshToken];
  }

  // Limpiar la cookie del navegador
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  res.status(200).json({ message: "Logout exitoso" });
});

module.exports = router;
