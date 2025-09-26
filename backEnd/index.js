import express from 'express';
import { Pool } from 'pg';

const app = express();
const pool = new Pool({
    user: process.env.DB_USER, // same as POSTGRES_USER
    host: process.env.DB_HOST,
    database: process.env.DB_NAME, // 👈 must match POSTGRES_DB
    password: process.env.DB_PASSWORD, // same as POSTGRES_PASSWORD
    port: process.env.DB_PORT,
});
const PORT = process.env.PORT;

app.get('/', (req, res) => {
    res.send('This my first backend container app!');
});

app.get('/users', async (req, res) => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS employees (
      id SERIAL PRIMARY KEY,
      first_name VARCHAR(50),
      last_name VARCHAR(50),
      email VARCHAR(100),
      hire_date DATE
    );
    INSERT INTO employees (first_name, last_name, email, hire_date) VALUES
    ('John', 'Doe','john.doe@example.com', '2020-01-15'),
    ('Jane', 'Smith', 'jane.smith@example.com', '2019-03-22');
    `);
    const data = await pool.query('Select * from employees');
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`server is listening on port: ${PORT}`);
});
