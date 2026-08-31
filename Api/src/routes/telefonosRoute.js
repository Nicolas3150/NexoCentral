const express = require("express");
const router = express.Router();
const controller = require("../controllers/telefonos.controller.js");

router.get("/", async function (req, res) {
  const telefonos = await controller.getTelefonos();
  res.json({ telefonos });
});

module.exports = router;
