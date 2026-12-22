const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const pool = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'sipandu_secret_key';

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Helper ubah array facilities -> string koma untuk disimpan di PostgreSQL
function normalizeFacilitiesToString(facilities) {
  if (Array.isArray(facilities)) {
    return facilities.map((s) => String(s).trim()).filter(Boolean).join(', ');
  }
  if (typeof facilities === 'string') {
    const trimmed = facilities.trim();
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((s) => String(s).trim()).filter(Boolean).join(', ');
      } catch (e) {}
    }
    return trimmed;
  }
  return '';
}

// Helper ubah baris site_settings di DB -> objek datar agar cocok dengan main.js & admin.js
function buildSettingsObject(rows) {
  const obj = {};
  rows.forEach((row) => {
    const key = row.setting_key;
    if (!key) return;
    if (key === 'sambutan_kadis' || key === 'kadis_profile') {
      if (row.value_id !== null && row.value_id !== undefined) obj.kadis_quote_id = row.value_id;
      if (row.value_en !== null && row.value_en !== undefined) obj.kadis_quote_en = row.value_en;
      if (row.image_url) obj.kadis_image_url = row.image_url;
    } else if (key === 'footer_address' || key === 'footer_email' || key === 'footer_phone' || key === 'kadis_name') {
      obj[key] = row.value_id || row.value_en || '';
    } else {
      if (row.value_id !== null && row.value_id !== undefined) obj[`${key}_id`] = row.value_id;
      if (row.value_en !== null && row.value_en !== undefined) obj[`${key}_en`] = row.value_en;
      if (row.image_url) obj[`${key}_image_url`] = row.image_url;
    }
  });
  return obj;
}

// Middleware Autentikasi Admin (JWT)
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Akses ditolak. Token login diperlukan.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token tidak valid atau sudah kedaluwarsa.' });
  }
}

// ==========================================
// 1. CEK STATUS SERVER
// ==========================================
app.get('/', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', message: 'API Si-PANDU aktif dan terhubung ke PostgreSQL' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Gagal terhubung ke database', error: err.message });
  }
});

app.get('/api/status', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'online', message: 'Server Si-PANDU & PostgreSQL aktif' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Database belum terhubung', error: err.message });
  }
});

// ==========================================
// 2. ENDPOINT PUBLIK
// ==========================================
app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil kategori', error: err.message });
  }
});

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

app.get('/api/destinations/:id', async (req, res) => {
  try {
    const query = `
      SELECT d.*, c.name_id AS category_name_id, c.name_en AS category_name_en, c.slug AS category_slug
      FROM destinations d
      JOIN categories c ON d.category_id = c.id
      WHERE d.id = $1
    `;
    const result = await pool.query(query, [req.params.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil detail destinasi', error: err.message });
  }
});

app.get('/api/harbor-contacts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM harbor_contacts ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil kontak pelabuhan', error: err.message });
  }
});

app.get('/api/settings', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM site_settings ORDER BY id ASC');
    res.json(buildSettingsObject(result.rows));
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil pengaturan situs', error: err.message });
  }
});

// ==========================================
// 3. AUTENTIKASI ADMIN
// ==========================================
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

// ==========================================
// 4. ADMIN CRUD: DESTINATIONS
// ==========================================
app.post('/api/admin/destinations', authenticateAdmin, async (req, res) => {
  try {
    const {
      category_id, title_id, title_en, description_id, description_en,
      location, image_url, price_range, facilities, contact_number, is_featured,
    } = req.body;

    if (!category_id || !title_id) {
      return res.status(400).json({ message: 'category_id dan title_id wajib diisi' });
    }

    const facStr = normalizeFacilitiesToString(facilities);
    const featuredBool = is_featured === true || is_featured === 'true';

    const result = await pool.query(
      `INSERT INTO destinations
        (category_id, title_id, title_en, description_id, description_en, location, image_url, price_range, facilities, contact_number, is_featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       RETURNING *`,
      [
        Number(category_id), title_id, title_en || title_id,
        description_id || '', description_en || description_id || '',
        location || '', image_url || '', price_range || 'Gratis',
        facStr, contact_number || null, featuredBool,
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal menambah destinasi', error: err.message });
  }
});

app.put('/api/admin/destinations/:id', authenticateAdmin, async (req, res) => {
  try {
    const {
      category_id, title_id, title_en, description_id, description_en,
      location, image_url, price_range, facilities, contact_number, is_featured,
    } = req.body;

    const facStr = normalizeFacilitiesToString(facilities);
    const featuredBool = is_featured === true || is_featured === 'true';

    const result = await pool.query(
      `UPDATE destinations SET
        category_id = COALESCE($1, category_id),
        title_id = COALESCE($2, title_id),
        title_en = COALESCE($3, title_en),
        description_id = COALESCE($4, description_id),
        description_en = COALESCE($5, description_en),
        location = COALESCE($6, location),
        image_url = COALESCE($7, image_url),
        price_range = COALESCE($8, price_range),
        facilities = $9,
        contact_number = $10,
        is_featured = $11,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = $12
       RETURNING *`,
      [
        category_id ? Number(category_id) : null, title_id, title_en,
        description_id, description_en, location, image_url,
        price_range, facStr, contact_number || null, featuredBool, req.params.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal memperbarui destinasi', error: err.message });
  }
});

app.delete('/api/admin/destinations/:id', authenticateAdmin, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM destinations WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan' });
    }
    res.json({ message: 'Destinasi berhasil dihapus', id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menghapus destinasi', error: err.message });
  }
});

// ==========================================
// 5. ADMIN CRUD: HARBOR CONTACTS
// ==========================================
app.post('/api/admin/harbor-contacts', authenticateAdmin, async (req, res) => {
  try {
    const { harbor_name, route_info_id, route_info_en, whatsapp_number, default_message, service_hours } = req.body;
    if (!harbor_name || !whatsapp_number) {
      return res.status(400).json({ message: 'harbor_name dan whatsapp_number wajib diisi' });
    }

    const result = await pool.query(
      `INSERT INTO harbor_contacts
        (harbor_name, route_info_id, route_info_en, whatsapp_number, default_message, service_hours)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [harbor_name, route_info_id || '', route_info_en || route_info_id || '', whatsapp_number, default_message || '', service_hours || '']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal menambah kontak pelabuhan', error: err.message });
  }
});

app.put('/api/admin/harbor-contacts/:id', authenticateAdmin, async (req, res) => {
  try {
    const { harbor_name, route_info_id, route_info_en, whatsapp_number, default_message, service_hours } = req.body;
    const result = await pool.query(
      `UPDATE harbor_contacts SET
        harbor_name = COALESCE($1, harbor_name),
        route_info_id = COALESCE($2, route_info_id),
        route_info_en = COALESCE($3, route_info_en),
        whatsapp_number = COALESCE($4, whatsapp_number),
        default_message = COALESCE($5, default_message),
        service_hours = COALESCE($6, service_hours)
       WHERE id = $7
       RETURNING *`,
      [harbor_name, route_info_id, route_info_en, whatsapp_number, default_message, service_hours, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Kontak pelabuhan tidak ditemukan' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal memperbarui kontak pelabuhan', error: err.message });
  }
});

app.delete('/api/admin/harbor-contacts/:id', authenticateAdmin, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM harbor_contacts WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Kontak pelabuhan tidak ditemukan' });
    }
    res.json({ message: 'Kontak pelabuhan berhasil dihapus', id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menghapus kontak pelabuhan', error: err.message });
  }
});

// ==========================================
// 6. ADMIN: SITE SETTINGS
// ==========================================
app.put('/api/admin/settings', authenticateAdmin, async (req, res) => {
  try {
    const b = req.body || {};
    const entries = [
      { key: 'kadis_name', val_id: b.kadis_name, val_en: b.kadis_name, img: null },
      { key: 'kadis_role', val_id: b.kadis_role_id, val_en: b.kadis_role_en, img: null },
      { key: 'kadis_title', val_id: b.kadis_title_id, val_en: b.kadis_title_en, img: null },
      { key: 'kadis_profile', val_id: b.kadis_quote_id, val_en: b.kadis_quote_en, img: b.kadis_image_url || null },
      { key: 'footer_address', val_id: b.footer_address, val_en: b.footer_address, img: null },
      { key: 'footer_email', val_id: b.footer_email, val_en: b.footer_email, img: null },
      { key: 'footer_phone', val_id: b.footer_phone, val_en: b.footer_phone, img: null },
      { key: 'footer_info', val_id: b.footer_info_id, val_en: b.footer_info_en, img: null },
    ];

    for (const item of entries) {
      if (item.val_id === undefined && item.val_en === undefined && item.img === null) continue;
      await pool.query(
        `INSERT INTO site_settings (setting_key, value_id, value_en, image_url)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (setting_key) DO UPDATE SET
           value_id = COALESCE(EXCLUDED.value_id, site_settings.value_id),
           value_en = COALESCE(EXCLUDED.value_en, site_settings.value_en),
           image_url = COALESCE(EXCLUDED.image_url, site_settings.image_url)`,
        [item.key, item.val_id ?? null, item.val_en ?? null, item.img]
      );
    }

    const updated = await pool.query('SELECT * FROM site_settings ORDER BY id ASC');
    res.json({ message: 'Pengaturan situs berhasil disimpan', data: buildSettingsObject(updated.rows) });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menyimpan pengaturan situs', error: err.message });
  }
});

// ==========================================
// 7. CHATBOT ASISTEN WISATA (STATELESS + AI & FALLBACK)
// ==========================================
app.post('/api/chat', async (req, res) => {
  try {
    const { message, lang = 'id', history = [] } = req.body || {};
    if (!message || !String(message).trim()) {
      return res.status(400).json({ message: 'Pesan tidak boleh kosong.' });
    }

    const [destRes, harborRes] = await Promise.all([
      pool.query(`
        SELECT d.title_id, d.title_en, d.location, d.price_range, d.facilities, d.description_id, c.name_id AS category
        FROM destinations d
        JOIN categories c ON d.category_id = c.id
        ORDER BY d.is_featured DESC, d.id ASC
      `),
      pool.query('SELECT harbor_name, route_info_id, whatsapp_number, service_hours FROM harbor_contacts ORDER BY id ASC'),
    ]);

    const destContext = destRes.rows
      .map((d) => `- [${d.category}] ${d.title_id} (${d.location}) | Harga: ${d.price_range || '-'} | Fasilitas: ${d.facilities || '-'} | Info: ${d.description_id || ''}`)
      .join('\n');

    const harborContext = harborRes.rows
      .map((h) => `- ${h.harbor_name}: ${h.route_info_id} | WA: +${h.whatsapp_number} | Jam: ${h.service_hours || '-'}`)
      .join('\n');

    const systemPrompt = `Kamu adalah Asisten Wisata resmi Si-PANDU Kabupaten Banggai Laut.
Jawablah dengan ramah, singkat, jelas, dan sopan dalam bahasa ${lang === 'en' ? 'Inggris' : 'Indonesia'}.
Gunakan HANYA data resmi di bawah ini. Jika pengunjung bertanya soal jadwal kapal/tiket kapal, arahkan ke kontak WhatsApp resmi pelabuhan.

DATA DESTINASI:
${destContext}

KONTAK PELABUHAN RESMI:
${harborContext}`;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({ reply: '', source: 'no_api_key' });
    }

    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content || '') }],
      })),
      { role: 'user', parts: [{ text: String(message) }] },
    ];

    const aiRes = await fetch(
`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
        }),
      }
    );

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      console.error('Gemini API error:', aiRes.status, errText);
      return res.json({ reply: '', source: 'fallback_ai_error', status: aiRes.status, detail: errText });
    }

    const aiData = await aiRes.json();
    const reply = aiData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    res.json({ reply, source: 'gemini' });
  } catch (err) {
    res.json({ reply: '', source: 'fallback_exception', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server Si-PANDU berjalan di http://localhost:${PORT}`);
});