import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config(); // load environment variables

export const pool = new pg.Pool({
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  database: process.env.PGDATABASE,
  ssl: {
    rejectUnauthorized: false // required for Render Postgres
  }
});
