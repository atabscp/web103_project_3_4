import express from 'express';
import cors from 'cors';
import locationsRouter from './routes/locations.js';  // .js extension required for ES modules
import eventsRouter from './routes/events.js';
import { pool } from './config/database.js';
import 'dotenv/config';  // At top if not there
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Virtual Community Space API is running!');
});

app.get('/test-db', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    res.json({ success: true, time: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use('/api/locations', locationsRouter);
app.use('/api/events', eventsRouter);

// Mount routes
app.use('/api/locations', locationsRouter);
app.use('/api/events', eventsRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});