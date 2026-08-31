const connection = require("../database/connection.js");

async function getAreasWithCounts() {
  const [rows] = await connection.query(
    `SELECT s.id, s.nombre AS title, s.descripcion AS description, s.slug AS href, COUNT(b.id) AS count
    FROM sistema s
    LEFT JOIN boton b ON s.id = b.sistema_id
    GROUP BY s.id, s.nombre, s.descripcion, href
    ORDER BY s.id`,
  );
  return rows;
}

async function getAreaById(endpoint) {
  const [rows] = await connection.query(
    `SELECT s.id, s.nombre AS title, s.descripcion AS description, s.slug AS href
    FROM sistema s
    WHERE s.id = ?`,
    [endpoint],
  );
  return rows[0];
}

async function getBotones(endpoint) {
  const [rows] = await connection.query(
    `SELECT id, descripcion AS h3, link AS href, icono, abre_nueva_pestana AS blanck, orden, sistema_id AS idSistema 
    FROM boton WHERE sistema_id = ? 
    ORDER BY orden ASC`,
    [endpoint],
  );
  return rows;
}

async function postBotones(endpoint, request) {
  const { descripcion, link, icono, blanck } = request.body;
  const [result] = await connection.query(
    `INSERT INTO boton (descripcion, link, icono, abre_nueva_pestana, orden, sistema_id) SELECT ?, ?, ?, ?, COALESCE(MAX(orden), 0) + 1, ? FROM boton WHERE sistema_id = ?`,
    [
      descripcion,
      link || "#",
      icono || "layout-grid",
      blanck === "true" || blanck === true,
      endpoint,
      endpoint,
    ],
  );
  const [rows] = await connection.query(
    "SELECT id, descripcion AS h3, link AS href, icono, abre_nueva_pestana AS blanck, orden, sistema_id AS idSistema FROM boton WHERE id = ?",
    [result.insertId],
  );
  return rows[0];
}

async function putBoton(endpoint, id, request) {
  const { descripcion, link, icono, blanck, orden } = request.body;
  const [result] = await connection.query(
    "UPDATE boton SET descripcion = ?, link = ?, icono = ?, abre_nueva_pestana = ?, orden = ? WHERE id = ? AND sistema_id = ?",
    [
      descripcion,
      link || "#",
      icono || "layout-grid",
      blanck === "true" || blanck === true,
      Number(orden),
      id,
      endpoint,
    ],
  );
  if (!result.affectedRows) return null;
  const [rows] = await connection.query(
    `SELECT id, descripcion AS h3, link AS href, icono, abre_nueva_pestana AS blanck, orden, sistema_id AS idSistema 
    FROM boton WHERE id = ?`,
    [id],
  );
  return rows[0];
}

async function deleteBoton(endpoint, id) {
  const [rows] = await connection.query(
    "SELECT * FROM boton WHERE id = ? AND sistema_id = ?",
    [id, endpoint],
  );
  if (!rows.length) return null;
  await connection.query(
    "DELETE FROM boton WHERE id = ? AND sistema_id = ?",
    [id, endpoint],
  );
  await connection.query(
    "UPDATE boton SET orden = orden - 1 WHERE sistema_id = ? AND orden > ?",
    [endpoint, rows[0].orden],
  );
  return rows[0];
}

async function changeOrder(endpoint, id, direction) {
  const [buttons] = await connection.query(
    "SELECT id, orden FROM boton WHERE sistema_id = ? ORDER BY orden",
    [endpoint],
  );
  const index = buttons.findIndex((button) => button.id === Number(id));
  const otherIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || otherIndex < 0 || otherIndex >= buttons.length) return;
  const current = buttons[index];
  const other = buttons[otherIndex];
  const databaseConnection = await connection.getConnection();
  try {
    await databaseConnection.beginTransaction();
    await databaseConnection.query(
      "UPDATE boton SET orden = 0 WHERE id = ?",
      [current.id],
    );
    await databaseConnection.query(
      "UPDATE boton SET orden = ? WHERE id = ?",
      [current.orden, other.id],
    );
    await databaseConnection.query(
      "UPDATE boton SET orden = ? WHERE id = ?",
      [other.orden, current.id],
    );
    await databaseConnection.commit();
  } catch (error) {
    await databaseConnection.rollback();
    throw error;
  } finally {
    databaseConnection.release();
  }
}

module.exports = {
  getAreasWithCounts,
  getAreaById,
  getBotones,
  postBotones,
  putBoton,
  deleteBoton,
  changeOrder,
};
