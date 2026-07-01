import pool from './db.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

export default async function createTables() {
  const connection = await pool.getConnection();
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE,
        password VARCHAR(255) NOT NULL,
        full_name VARCHAR(255),
        phone_number VARCHAR(50) NOT NULL,
        is_admin BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        id VARCHAR(36) PRIMARY KEY,
        user_id VARCHAR(36),
        patient_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone_number VARCHAR(50) NOT NULL,
        appointment_date DATE NOT NULL,
        preferred_time VARCHAR(100) NOT NULL,
        treatment VARCHAR(100) NOT NULL,
        message TEXT,
        status VARCHAR(20) DEFAULT 'pending',
        created_by_admin BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    await connection.query(`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS username VARCHAR(255) UNIQUE AFTER id
    `).catch(() => {});

    const [adminByEmail] = await connection.query('SELECT id, username FROM users WHERE email = ?', [process.env.ADMIN_EMAIL]);
    if (adminByEmail.length > 0 && !adminByEmail[0].username) {
      await connection.query('UPDATE users SET username = ? WHERE id = ?', ['admin', adminByEmail[0].id]);
      console.log('Admin username updated');
    } else if (adminByEmail.length === 0) {
      const [byUsername] = await connection.query('SELECT id FROM users WHERE username = ?', ['admin']);
      if (byUsername.length === 0) {
        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
        await connection.query(
          'INSERT INTO users (id, username, email, password, full_name, phone_number, is_admin) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [crypto.randomUUID(), 'admin', process.env.ADMIN_EMAIL, hashedPassword, 'Admin Shubham', '', true]
        );
        console.log('Default admin user created');
      }
    }

    console.log('Tables ready');
  } finally {
    connection.release();
  }
}
