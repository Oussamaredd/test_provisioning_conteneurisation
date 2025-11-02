const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Create table if not exists
pool.query(`
  CREATE TABLE IF NOT EXISTS tickets (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'open'
  )
`);

const getAllTickets = async () => {
  const res = await pool.query('SELECT * FROM tickets ORDER BY id ASC');
  return res.rows;
};

const getTicketById = async (id) => {
  const res = await pool.query('SELECT * FROM tickets WHERE id=$1', [id]);
  return res.rows[0];
};

const createTicket = async (title, status = 'open') => {
  const res = await pool.query(
    'INSERT INTO tickets (title, status) VALUES ($1, $2) RETURNING *',
    [title, status]
  );
  return res.rows[0];
};

const updateTicket = async (id, data) => {
  const fields = [];
  const values = [];
  let idx = 1;

  if (data.title) {
    fields.push(`title=$${idx++}`);
    values.push(data.title);
  }
  if (data.status) {
    fields.push(`status=$${idx++}`);
    values.push(data.status);
  }
  if (fields.length === 0) return getTicketById(id);

  values.push(id);
  const res = await pool.query(
    `UPDATE tickets SET ${fields.join(', ')} WHERE id=$${idx} RETURNING *`,
    values
  );
  return res.rows[0];
};

const deleteTicket = async (id) => {
  const res = await pool.query('DELETE FROM tickets WHERE id=$1 RETURNING *', [id]);
  return res.rows[0];
};

module.exports = {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket
};
