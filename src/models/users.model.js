const pool = require("../db/connection");
const { randomUUID } = require('crypto');

const getUsers = async () => {
  const [rows] = await pool.query("SELECT * FROM users");
  return rows;
};

const getUserById = async (userId) => {
  const query = `
    SELECT *
    FROM users
    WHERE id = ?
  `;

  const [rows] = await pool.execute(query, [userId]);

  return rows[0] || null;
};

const createUser = async ({fullName, userName, email, password}) => {
  const id = randomUUID();
  const query = `
    INSERT INTO users (id, fullName, userName, email, password)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [result] = await pool.execute(query, [id, fullName, userName, email, password]);
  return id;
}

const updateUser = async (userId, {fullName, userName, email, password}) => {
  const query = `
    UPDATE users
    SET fullName = ?, userName = ?, email = ?, password = ?
    WHERE id = ?
  `;
  const [result] = await pool.execute(query, [fullName, userName, email, password, userId]);
  return result.affectedRows;
}

const deleteUser = async (userId) => {
  const query = `
    DELETE FROM users
    WHERE id = ?
  `;
  const [result] = await pool.execute(query, [userId]);
  return result.affectedRows;
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
