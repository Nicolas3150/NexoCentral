const connection = require("../database/connection.js");

async function getUser(username) {
  const [rows] = await connection.query(
    "SELECT * FROM usuario WHERE username = ?",
    [username]
  );
  return rows[0];
}

module.exports = { getUser };