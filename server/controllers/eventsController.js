import { pool } from '../config/database.js';

export const getAllEvents = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT e.*, l.name as location_name 
      FROM events e 
      JOIN locations l ON e.location_id = l.id 
      ORDER BY e.event_date
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getEventsByLocation = async (req, res) => {
  try {
    const { locationId } = req.params;
    const result = await pool.query(`
      SELECT e.*, l.name as location_name 
      FROM events e 
      JOIN locations l ON e.location_id = l.id 
      WHERE l.id = $1 
      ORDER BY e.event_date
    `, [locationId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};