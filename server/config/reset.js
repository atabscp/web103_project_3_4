import { pool } from './database.js';
import 'dotenv/config';  // This loads .env into process.env

const resetDatabase = async () => {
  const client = await pool.connect();
  try {
    // Drop tables if they exist
    await client.query('DROP TABLE IF EXISTS events CASCADE');
    await client.query('DROP TABLE IF EXISTS locations CASCADE');

    // Create locations table
    await client.query(`
      CREATE TABLE locations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) UNIQUE NOT NULL,
        description TEXT
      )
    `);

    // Create events table
    await client.query(`
      CREATE TABLE events (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        event_date TIMESTAMP NOT NULL,
        location_id INTEGER REFERENCES locations(id) ON DELETE CASCADE
      )
    `);

    // Insert sample locations
    await client.query(`
      INSERT INTO locations (name, description) VALUES
      ('Downtown Plaza', 'Vibrant city center for live music'),
      ('Park Amphitheater', 'Outdoor venue for concerts'),
      ('Underground Club', 'Intimate spot for indie bands'),
      ('Rooftop Lounge', 'Sky-high views with jazz nights')
    `);

    // Insert sample events
    await client.query(`
      INSERT INTO events (title, description, event_date, location_id) VALUES
      ('Rock Fest 2025', 'Epic guitar solos', '2025-11-15 20:00:00', 1),
      ('Jazz Under Stars', 'Smooth saxophone', '2025-10-20 19:00:00', 2),
      ('Indie Night', 'New band showcase', '2025-09-01 21:00:00', 3),
      ('Acoustic Sunset', 'Guitar and vibes', '2025-10-25 18:00:00', 4),
      ('Blues Revival', 'Classic tunes', '2025-12-01 22:00:00', 1)
    `);

    console.log('Database reset and seeded successfully!');
  } catch (err) {
    console.error('Error resetting database:', err);
  } finally {
    client.release();
    await pool.end(); // Close the pool to exit Node
  }
};

// Run the script
resetDatabase();
