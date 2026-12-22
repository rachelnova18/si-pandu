const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const pool = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'sipandu_secret_key';

app.use(cors());
app.use(express.json());

// Cek status server & koneksi database
app.get('/', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', message: 'API Si-PANDU aktif dan terhubung ke PostgreSQL' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Gagal terhubung ke database', error: err.message });
  }
});

// ==========================================
// 1. ENDPOINT PUBLIK
// ==========================================

// GET /api/categories
app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil kategori', error: err.message });
  }
});

// GET /api/destinations (?category=, ?featured=true, ?search=)
app.get('/api/destinations', async (req, res) => {
  try {
    const { category, featured, search } = req.query;
    const conditions = [];
    const values = [];

    if (category) {
      values.push(category);
      conditions.push(`(c.slug = $${values.length} OR c.id::text = $${values.length})`);
    }

    if (featured === 'true') {
      conditions.push('d.is_featured = TRUE');
    }

    if (search) {
      values.push(`%${search}%`);
      conditions.push(
        `(d.title_id ILIKE $${values.length} OR d.title_en ILIKE $${values.length} OR d.location ILIKE $${values.length})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const query = `
      SELECT d.*, c.name_id AS category_name_id, c.name_en AS category_name_en, c.slug AS category_slug
      FROM destinations d
      JOIN categories c ON d.category_id = c.id
      ${whereClause}
      ORDER BY d.is_featured DESC, d.id ASC
    `;

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil destinasi', error: err.message });
  }
});

// GET /api/destinations/:id
app.get('/api/destinations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const query = `
      SELECT d.*, c.name_id AS category_name_id, c.name_en AS category_name_en, c.slug AS category_slug
      FROM destinations d
      JOIN categories c ON d.category_id = c.id
      WHERE d.id = $1
    `;
    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil detail destinasi', error: err.message });
  }
});

// GET /api/harbor-contacts
app.get('/api/harbor-contacts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM harbor_contacts ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil kontak pelabuhan', error: err.message });
  }
});

// GET /api/settings
app.get('/api/settings', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM site_settings ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil pengaturan situs', error: err.message });
  }
});

// ==========================================
// 2. AUTENTIKASI ADMIN
// ==========================================

// POST /api/admin/login
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username dan password wajib diisi' });
    }

    const result = await pool.query('SELECT * FROM admin_users WHERE username = $1', [username]);
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Username atau password salah' });
    }

    const admin = result.rows[0];
    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Username atau password salah' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username, role: admin.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login berhasil',
      token,
      user: { id: admin.id, username: admin.username, role: admin.role },
    });
  } catch (err) {
    res.status(500).json({ message: 'Gagal login', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server Si-PANDU berjalan di http://localhost:${PORT}`);
});