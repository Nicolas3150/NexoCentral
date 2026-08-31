const express = require("express");
const controller = require("../controllers/botones.controller.js");
const authMiddleware = require("../middlewares/authMiddleware.js");

const router = express.Router();
function parseEndpoint(value) {
  const endpoint = Number(value);
  return Number.isInteger(endpoint) && endpoint > 0 ? endpoint : null;
}

router.get("/areas", async (req, res) => {
  try {
    const areas = await controller.getAreasWithCounts();
    res.json(areas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener las áreas" });
  }
});

router.get("/area/:endpoint", async (req, res) => {
  const endpoint = parseEndpoint(req.params.endpoint);
  if (!endpoint) return res.status(400).json({ message: "Sistema inválido" });
  try {
    const area = await controller.getAreaById(endpoint);
    if (!area) return res.status(404).json({ message: "Área no encontrada" });
    res.json(area);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener el área" });
  }
});


router.get("/:endpoint", async (req, res) => {
  const endpoint = parseEndpoint(req.params.endpoint);
  if (!endpoint) return res.status(400).json({ message: "Sistema inválido" });

  try {
    const buttons = await controller.getBotones(endpoint);
    res.json(buttons);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener los servicios" });
  }
});

// Rutas protegidas por autenticación
router.post("/:endpoint", authMiddleware, async (req, res) => {
  const endpoint = parseEndpoint(req.params.endpoint);
  if (!endpoint) return res.status(400).json({ message: "Sistema inválido" });

  try {
    const button = await controller.postBotones(endpoint, req);
    res.status(201).json(button);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear el nuevo botón" });
  }
});

router.put("/orden/:endpoint/:id", authMiddleware, async (req, res) => {
  const endpoint = parseEndpoint(req.params.endpoint);
  if (!endpoint) return res.status(400).json({ message: "Sistema inválido" });

  try {
    await controller.changeOrder(endpoint, req.params.id, req.body.direction);
    res.json({ message: "Orden actualizado con éxito" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al cambiar el orden" });
  }
});

router.put("/:endpoint/:id", authMiddleware, async (req, res) => {
  const endpoint = parseEndpoint(req.params.endpoint);
  if (!endpoint) return res.status(400).json({ message: "Sistema inválido" });

  try {
    const button = await controller.putBoton(endpoint, req.params.id, req);
    if (!button) return res.status(404).json({ message: "Botón no encontrado" });
    res.json(button);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al actualizar el botón" });
  }
});

router.delete("/:endpoint/:id", authMiddleware, async (req, res) => {
  const endpoint = parseEndpoint(req.params.endpoint);
  if (!endpoint) return res.status(400).json({ message: "Sistema inválido" });

  try {
    const button = await controller.deleteBoton(endpoint, req.params.id);
    if (!button) return res.status(404).json({ message: "Botón no encontrado" });
    res.json(button);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al eliminar el botón" });
  }
});

module.exports = router;
