const connection = require("../database/connection.js");

async function getTelefonos() {
  const [rows] = await connection.query(
    `SELECT t.id, t.ip, t.numero, t.detalle, sub.nombre AS subservicio, s.nombre AS servicio, u.planta, u.bloque 
    FROM telefono t 
    LEFT JOIN subservicio sub ON sub.id = t.subservicio_id 
    LEFT JOIN servicio s ON s.id = sub.servicio_id 
    LEFT JOIN ubicacion u ON u.id = sub.ubicacion_id 
    ORDER BY s.nombre, sub.nombre, t.numero`,
  );
  return rows;
}

module.exports = { getTelefonos };
