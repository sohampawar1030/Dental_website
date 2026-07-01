import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.post('/signup', async (req, res) => {
  try {
    const { username, password, phone, fullName, email } = req.body;

    if (!username || !password || !phone) {
      return res.status(400).json({ error: 'Username, password, and phone are required' });
    }

    const [existing] = await pool.query('SELECT id FROM users WHERE username = ? OR phone_number = ?', [username, phone]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Username or phone already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const id = crypto.randomUUID();

    await pool.query(
      'INSERT INTO users (id, username, email, password, full_name, phone_number) VALUES (?, ?, ?, ?, ?, ?)',
      [id, username, email || null, hashedPassword, fullName || '', phone]
    );

    const token = jwt.sign(
      { id, username, email, is_admin: false },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    const user = {
      id,
      username,
      email: email || '',
      user_metadata: { full_name: fullName || '', phone_number: phone },
    };

    res.status(201).json({ user, token });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/signin', async (req, res) => {
  try {
    const { username, password } = req.body;

    const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const user = rows[0];
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email, is_admin: user.is_admin },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email || '',
        user_metadata: { full_name: user.full_name, phone_number: user.phone_number },
        is_admin: user.is_admin,
      },
      token,
    });
  } catch (err) {
    console.error('Signin error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/session', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, username, email, full_name, phone_number, is_admin FROM users WHERE id = ?',
      [req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    const user = rows[0];
    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email || '',
        user_metadata: { full_name: user.full_name, phone_number: user.phone_number },
        is_admin: user.is_admin,
      },
    });
  } catch (err) {
    console.error('Session error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
