import { Router } from 'express';
import crypto from 'crypto';
import pool from '../db.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { sendBookingConfirmation, sendStatusUpdate } from '../services/email.js';

const router = Router();

router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM appointments ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('Fetch appointments error:', err);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

router.get('/my', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM appointments WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error('Fetch my appointments error:', err);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

router.post('/', authenticateToken, async (req, res) => {
  try {
    const { patient_name, email, phone_number, appointment_date, preferred_time, treatment, message } = req.body;

    const [active] = await pool.query(
      "SELECT id FROM appointments WHERE user_id = ? AND status IN ('pending','approved')",
      [req.user.id]
    );
    if (active.length > 0) {
      return res.status(400).json({ error: 'You already have a pending/approved appointment. Please cancel it before booking a new one.' });
    }

    const id = crypto.randomUUID();

    await pool.query(
      `INSERT INTO appointments (id, user_id, patient_name, email, phone_number, appointment_date, preferred_time, treatment, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [id, req.user.id, patient_name, email, phone_number, appointment_date, preferred_time, treatment, message || null]
    );

    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [id]);

    sendBookingConfirmation(rows[0]);

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Create appointment error:', err);
    res.status(500).json({ error: 'Failed to create appointment' });
  }
});

router.patch('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const [existing] = await pool.query(
      'SELECT id FROM appointments WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    await pool.query(
      "UPDATE appointments SET status = 'cancelled', updated_at = NOW() WHERE id = ?",
      [req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Cancel appointment error:', err);
    res.status(500).json({ error: 'Failed to cancel appointment' });
  }
});

router.patch('/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    await pool.query(
      'UPDATE appointments SET status = ?, updated_at = NOW() WHERE id = ?',
      [status, req.params.id]
    );

    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [req.params.id]);
    if (rows.length > 0 && rows[0].email) {
      sendStatusUpdate(rows[0], status);
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Update status error:', err);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { patient_name, email, phone_number, appointment_date, preferred_time, treatment, message } = req.body;
    await pool.query(
      'UPDATE appointments SET patient_name = ?, email = ?, phone_number = ?, appointment_date = ?, preferred_time = ?, treatment = ?, message = ?, updated_at = NOW() WHERE id = ?',
      [patient_name, email, phone_number, appointment_date, preferred_time, treatment, message || null, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Update appointment error:', err);
    res.status(500).json({ error: 'Failed to update appointment' });
  }
});

router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM appointments WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Delete appointment error:', err);
    res.status(500).json({ error: 'Failed to delete appointment' });
  }
});

router.post('/admin-create', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { patient_name, email, phone_number, appointment_date, preferred_time, treatment, message } = req.body;
    const id = crypto.randomUUID();

    await pool.query(
      `INSERT INTO appointments (id, patient_name, email, phone_number, appointment_date, preferred_time, treatment, message, status, created_by_admin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'approved', TRUE)`,
      [id, patient_name, email, phone_number, appointment_date, preferred_time, treatment, message || null]
    );

    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [id]);
    if (rows.length > 0) sendBookingConfirmation(rows[0]);

    res.status(201).json({ id, success: true });
  } catch (err) {
    console.error('Admin create error:', err);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

export default router;
