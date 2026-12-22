require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const pool = require('./config/db');
const cloudinary = require('./config/cloudinary');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'sipandu_secret_dev';

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Konfigurasi Multer (simpan sementara di memori sebelum upload ke Cloudinary)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Maksimal 5 MB
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/gif',
    ];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Format file harus berupa gambar (JPG, PNG, WEBP, atau GIF).'));
    }
  },
});

// Wrapper Multer agar tetap mendukung request JSON biasa & mengembalikan error rapi
function uploadImageOptional(req, res, next) {
  if (req.is('multipart/form-data')) {
    upload.single('image')(req, res, (err) => {
      if (err) {
        if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ message: 'Ukuran gambar maksimal 5 MB.' });
        }
        return res.status(400).json({ message: err.message || 'Gagal memproses file gambar.' });
      }
      next();
    });
  } else {
    next();
  }
}

// Helper upload buffer gambar ke Cloudinary
function uploadBufferToCloudinary(fileBuffer, folder = 'sipandu/destinations') {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(fileBuffer);
  });
}

// Helper konversi facilities (array / JSON string dari FormData) ke string
function normalizeFacilities(value) {
  if (value === undefined || value === null) return '';
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean).join(', ');
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean).join(', ');
        }
      } catch (_) {
        // Biarkan sebagai string biasa jika bukan JSON valid
      }
    }
    return trimmed;
  }
  return String(value);
}

// Helper parsing boolean dari FormData / JSON
function parseBoolean(value, fallback = false) {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const lower = value.trim().toLowerCase();
    if (lower === 'true' || lower === '1' || lower === 'yes') return true;
    if (lower === 'false' || lower === '0' || lower === 'no') return false;
  }
  return fallback;
}

// Middleware Autentikasi Admin (JWT)
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Akses ditolak. Token tidak ditemukan.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token tidak valid atau sudah kedaluwarsa.' });
  }
}

// ==========================================
// 1. HEALTH CHECK & STATUS
// ==========================================
app.get('/', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      status: 'ok',
      message: 'API Si-PANDU aktif dan terhubung ke PostgreSQL',
    });
  } catch (err) {
    console.error('DB health check error:', err.message);
    res.status(500).json({ status: 'error', message: 'Gagal terhubung ke database' });
  }
});

app.get('/api/status', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'online', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'offline', database: 'disconnected' });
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
    console.error('Error GET /api/categories:', err.message);
    res.status(500).json({ message: 'Gagal mengambil data kategori.' });
  }
});

app.get('/api/destinations', async (req, res) => {
  try {
    const { category, featured, search } = req.query;
    const conditions = [];
    const values = [];

    if (category && category !== 'all') {
      values.push(category);
      conditions.push(`c.slug = $${values.length}`);
    }

    if (featured === 'true') {
      conditions.push('d.is_featured = true');
    }

    if (search && search.trim() !== '') {
      values.push(`%${search.trim()}%`);
      conditions.push(
        `(d.title_id ILIKE $${values.length} OR d.title_en ILIKE $${values.length} OR d.description_id ILIKE $${values.length} OR d.location ILIKE $${values.length})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const query = `
      SELECT d.*, c.slug AS category_slug, c.name_id AS category_name_id, c.name_en AS category_name_en
      FROM destinations d
      LEFT JOIN categories c ON d.category_id = c.id
      ${whereClause}
      ORDER BY d.is_featured DESC, d.id ASC
    `;

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    console.error('Error GET /api/destinations:', err.message);
    res.status(500).json({ message: 'Gagal mengambil data destinasi.' });
  }
});

app.get('/api/destinations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT d.*, c.slug AS category_slug, c.name_id AS category_name_id, c.name_en AS category_name_en
       FROM destinations d
       LEFT JOIN categories c ON d.category_id = c.id
       WHERE d.id = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan.' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error GET /api/destinations/:id:', err.message);
    res.status(500).json({ message: 'Gagal mengambil detail destinasi.' });
  }
});

app.get('/api/harbor-contacts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM harbor_contacts ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error GET /api/harbor-contacts:', err.message);
    res.status(500).json({ message: 'Gagal mengambil data kontak pelabuhan.' });
  }
});

app.get('/api/settings', async (req, res) => {
  try {
    const result = await pool.query('SELECT setting_key, value_id, value_en, image_url FROM site_settings');
    const settingsObj = {};
    for (const row of result.rows) {
      const key = row.setting_key;
      settingsObj[key] = row.value_id ?? row.value_en ?? row.image_url ?? '';
      if (row.value_id !== null && row.value_id !== undefined) {
        settingsObj[`${key}_id`] = row.value_id;
      }
      if (row.value_en !== null && row.value_en !== undefined) {
        settingsObj[`${key}_en`] = row.value_en;
      }
      if (row.image_url !== null && row.image_url !== undefined) {
        settingsObj[`${key}_image_url`] = row.image_url;
      }
    }
    res.json(settingsObj);
  } catch (err) {
    console.error('Error GET /api/settings:', err.message);
    res.status(500).json({ message: 'Gagal mengambil pengaturan situs.' });
  }
});

// ==========================================
// 3. AUTENTIKASI ADMIN
// ==========================================
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ message: 'Username dan password wajib diisi.' });
    }

    const result = await pool.query('SELECT * FROM admin_users WHERE username = $1', [username]);
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Username atau password salah.' });
    }

    const admin = result.rows[0];
    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Username atau password salah.' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username, role: admin.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login berhasil',
      token,
      admin: { id: admin.id, username: admin.username, role: admin.role },
    });
  } catch (err) {
    console.error('Error POST /api/admin/login:', err.message);
    res.status(500).json({ message: 'Terjadi kesalahan saat login.' });
  }
});

// ==========================================
// 4. CRUD ADMIN - DESTINASI (Cloudinary + Multer)
// ==========================================
app.post('/api/admin/destinations', authenticateAdmin, uploadImageOptional, async (req, res) => {
  try {
    const body = req.body || {};
    const titleId = body.title_id || body.name_id || '';
    const titleEn = body.title_en || body.name_en || titleId;
    const descriptionId = body.description_id || '';
    const descriptionEn = body.description_en || descriptionId;
    const location = body.location || '';
    const priceRange = body.price_range || body.ticket_price || '';
    const contactNumber = body.contact_number || null;
    const normalizedFacilities = normalizeFacilities(body.facilities);
    const featuredBool = parseBoolean(body.is_featured, false);

    let resolvedCategoryId = body.category_id ? Number(body.category_id) : null;
    if (!resolvedCategoryId && body.category_slug) {
      const catRes = await pool.query('SELECT id FROM categories WHERE slug = $1', [body.category_slug]);
      if (catRes.rows.length > 0) resolvedCategoryId = catRes.rows[0].id;
    }

    let finalImageUrl = body.image_url || null;
    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, 'sipandu/destinations');
      finalImageUrl = uploadResult.secure_url;
      console.log('Upload Cloudinary berhasil:', finalImageUrl);
    }

    const result = await pool.query(
      `INSERT INTO destinations (
        category_id, title_id, title_en, description_id, description_en,
        location, image_url, price_range, facilities, contact_number, is_featured
      ) VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10, $11
      ) RETURNING *`,
      [
        resolvedCategoryId,
        titleId,
        titleEn,
        descriptionId,
        descriptionEn,
        location,
        finalImageUrl,
        priceRange,
        normalizedFacilities,
        contactNumber,
        featuredBool,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error POST /api/admin/destinations:', err);
    res.status(500).json({ message: 'Gagal menambahkan destinasi.', error: err.message });
  }
});

app.put('/api/admin/destinations/:id', authenticateAdmin, uploadImageOptional, async (req, res) => {
  try {
    const { id } = req.params;
    const existingRes = await pool.query('SELECT * FROM destinations WHERE id = $1', [id]);
    if (existingRes.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan.' });
    }
    const existing = existingRes.rows[0];
    const body = req.body || {};

    let resolvedCategoryId = body.category_id ? Number(body.category_id) : existing.category_id;
    if (!body.category_id && body.category_slug) {
      const catRes = await pool.query('SELECT id FROM categories WHERE slug = $1', [body.category_slug]);
      if (catRes.rows.length > 0) resolvedCategoryId = catRes.rows[0].id;
    }

    let finalImageUrl = existing.image_url;
    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, 'sipandu/destinations');
      finalImageUrl = uploadResult.secure_url;
      console.log('Upload Cloudinary berhasil:', finalImageUrl);
    } else if (body.image_url !== undefined && body.image_url !== '') {
      finalImageUrl = body.image_url;
    }

    const titleId = body.title_id ?? body.name_id ?? existing.title_id;
    const titleEn = body.title_en ?? body.name_en ?? existing.title_en;
    const descriptionId = body.description_id ?? existing.description_id;
    const descriptionEn = body.description_en ?? existing.description_en;
    const location = body.location ?? existing.location;
    const priceRange = body.price_range ?? body.ticket_price ?? existing.price_range;
    const contactNumber = body.contact_number !== undefined ? body.contact_number : existing.contact_number;
    const normalizedFacilities =
      body.facilities !== undefined ? normalizeFacilities(body.facilities) : existing.facilities;
    const featuredBool =
      body.is_featured !== undefined ? parseBoolean(body.is_featured, existing.is_featured) : existing.is_featured;

    const result = await pool.query(
      `UPDATE destinations SET
        category_id = $1,
        title_id = $2,
        title_en = $3,
        description_id = $4,
        description_en = $5,
        location = $6,
        image_url = $7,
        price_range = $8,
        facilities = $9,
        contact_number = $10,
        is_featured = $11,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $12
      RETURNING *`,
      [
        resolvedCategoryId,
        titleId,
        titleEn,
        descriptionId,
        descriptionEn,
        location,
        finalImageUrl,
        priceRange,
        normalizedFacilities,
        contactNumber,
        featuredBool,
        id,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error PUT /api/admin/destinations/:id:', err);
    res.status(500).json({ message: 'Gagal memperbarui destinasi.', error: err.message });
  }
});

app.delete('/api/admin/destinations/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM destinations WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan.' });
    }
    res.json({ message: 'Destinasi berhasil dihapus.', id: result.rows[0].id });
  } catch (err) {
    console.error('Error DELETE /api/admin/destinations/:id:', err.message);
    res.status(500).json({ message: 'Gagal menghapus destinasi.' });
  }
});

// ==========================================
// 5. CRUD ADMIN - KONTAK PELABUHAN
// ==========================================
app.post('/api/admin/harbor-contacts', authenticateAdmin, async (req, res) => {
  try {
    const body = req.body || {};
    const result = await pool.query(
      `INSERT INTO harbor_contacts (
        harbor_name, route_info_id, route_info_en, whatsapp_number, default_message, service_hours
      ) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        body.harbor_name || body.name || '',
        body.route_info_id || body.route || '',
        body.route_info_en || body.route_info_id || body.route || '',
        body.whatsapp_number || '',
        body.default_message || body.notes || '',
        body.service_hours || body.operating_hours || '',
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error POST /api/admin/harbor-contacts:', err.message);
    res.status(500).json({ message: 'Gagal menambahkan kontak pelabuhan.' });
  }
});

app.put('/api/admin/harbor-contacts/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const existingRes = await pool.query('SELECT * FROM harbor_contacts WHERE id = $1', [id]);
    if (existingRes.rows.length === 0) {
      return res.status(404).json({ message: 'Kontak pelabuhan tidak ditemukan.' });
    }
    const existing = existingRes.rows[0];
    const body = req.body || {};

    const result = await pool.query(
      `UPDATE harbor_contacts SET
        harbor_name = $1,
        route_info_id = $2,
        route_info_en = $3,
        whatsapp_number = $4,
        default_message = $5,
        service_hours = $6
       WHERE id = $7 RETURNING *`,
      [
        body.harbor_name ?? body.name ?? existing.harbor_name,
        body.route_info_id ?? body.route ?? existing.route_info_id,
        body.route_info_en ?? existing.route_info_en,
        body.whatsapp_number ?? existing.whatsapp_number,
        body.default_message ?? body.notes ?? existing.default_message,
        body.service_hours ?? body.operating_hours ?? existing.service_hours,
        id,
      ]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error PUT /api/admin/harbor-contacts/:id:', err.message);
    res.status(500).json({ message: 'Gagal memperbarui kontak pelabuhan.' });
  }
});

app.delete('/api/admin/harbor-contacts/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM harbor_contacts WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Kontak pelabuhan tidak ditemukan.' });
    }
    res.json({ message: 'Kontak pelabuhan berhasil dihapus.', id: result.rows[0].id });
  } catch (err) {
    console.error('Error DELETE /api/admin/harbor-contacts/:id:', err.message);
    res.status(500).json({ message: 'Gagal menghapus kontak pelabuhan.' });
  }
});

// ==========================================
// 6. UPDATE PENGATURAN SITUS (ADMIN)
// ==========================================
app.put('/api/admin/settings', authenticateAdmin, async (req, res) => {
  try {
    const body = req.body || {};

    if (body.setting_key) {
      await pool.query(
        `INSERT INTO site_settings (setting_key, value_id, value_en, image_url)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (setting_key) DO UPDATE SET
           value_id = COALESCE(EXCLUDED.value_id, site_settings.value_id),
           value_en = COALESCE(EXCLUDED.value_en, site_settings.value_en),
           image_url = COALESCE(EXCLUDED.image_url, site_settings.image_url)`,
        [body.setting_key, body.value_id ?? null, body.value_en ?? null, body.image_url ?? null]
      );
    } else {
      const entries = Object.entries(body);
      if (entries.length === 0) {
        return res.status(400).json({ message: 'Tidak ada data pengaturan yang dikirim.' });
      }
      for (const [key, value] of entries) {
        const strVal = value !== null && value !== undefined ? String(value) : '';
        const isImage = key.includes('image');
        await pool.query(
          `INSERT INTO site_settings (setting_key, value_id, value_en, image_url)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (setting_key) DO UPDATE SET
             value_id = EXCLUDED.value_id,
             value_en = EXCLUDED.value_en,
             image_url = EXCLUDED.image_url`,
          [key, isImage ? null : strVal, isImage ? null : strVal, isImage ? strVal : null]
        );
      }
    }

    const updated = await pool.query('SELECT setting_key, value_id, value_en, image_url FROM site_settings');
    res.json({ message: 'Pengaturan berhasil diperbarui.', settings: updated.rows });
  } catch (err) {
    console.error('Error PUT /api/admin/settings:', err.message);
    res.status(500).json({ message: 'Gagal memperbarui pengaturan situs.' });
  }
});

// ==========================================
// 7. CHATBOT AI STATELESS (GEMINI + KONTEKS DB)
// ==========================================
app.post('/api/chat', async (req, res) => {
  try {
    const { message, lang = 'id' } = req.body || {};
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ message: 'Pesan tidak boleh kosong.' });
    }

    const destRes = await pool.query(`
      SELECT d.title_id, d.title_en, d.location, d.price_range, d.facilities,
             c.name_id AS category_name
      FROM destinations d
      LEFT JOIN categories c ON d.category_id = c.id
      ORDER BY d.id ASC
    `);
    const harborRes = await pool.query(
      'SELECT harbor_name, route_info_id, whatsapp_number, service_hours FROM harbor_contacts ORDER BY id ASC'
    );

    const destContext = destRes.rows
      .map(
        (d) =>
          `- ${d.title_id} (${d.category_name || 'Wisata'}) | Lokasi: ${d.location || '-'} | Harga: ${d.price_range || '-'} | Fasilitas: ${d.facilities || '-'}`
      )
      .join('\n');

    const harborContext = harborRes.rows
      .map(
        (h) =>
          `- ${h.harbor_name} | Rute: ${h.route_info_id || '-'} | WA: ${h.whatsapp_number || '-'} | Jam: ${h.service_hours || '-'}`
      )
      .join('\n');

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        reply:
          lang === 'en'
            ? 'Sorry, the AI assistant is currently using basic info. Available destinations include: ' +
              destRes.rows.slice(0, 5).map((d) => d.title_en || d.title_id).join(', ')
            : 'Halo! Asisten AI sedang dalam mode dasar. Berikut beberapa destinasi di Banggai Laut: ' +
              destRes.rows.slice(0, 5).map((d) => d.title_id).join(', '),
        source: 'no_api_key',
      });
    }

    const systemPrompt =
      lang === 'en'
        ? `You are Si-PANDU Assistant, a friendly tourism guide for Banggai Laut Regency, Central Sulawesi, Indonesia. Answer concisely and politely based strictly on this live database context:\n\nDestinations:\n${destContext}\n\nHarbor Contacts:\n${harborContext}`
        : `Kamu adalah Asisten Si-PANDU, pemandu wisata ramah untuk Kabupaten Banggai Laut, Sulawesi Tengah. Jawab dengan singkat, jelas, sopan, dan berdasarkan data terbaru dari database berikut:\n\nDestinasi:\n${destContext}\n\nKontak Pelabuhan:\n${harborContext}`;

    const aiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;
    const aiRes = await fetch(aiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nPertanyaan pengunjung: ${message}` }],
          },
        ],
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      console.error('Gemini API error:', aiRes.status, errText);
      return res.json({
        reply:
          lang === 'en'
            ? 'Sorry, the AI service is temporarily busy. Popular destinations in Banggai Laut: ' +
              destRes.rows.slice(0, 5).map((d) => d.title_en || d.title_id).join(', ')
            : 'Maaf, layanan AI sedang sibuk. Beberapa destinasi populer di Banggai Laut: ' +
              destRes.rows.slice(0, 5).map((d) => d.title_id).join(', '),
        source: 'fallback',
      });
    }

    const aiData = await aiRes.json();
    const reply =
      aiData?.candidates?.[0]?.content?.parts?.[0]?.text ||
      (lang === 'en'
        ? 'Sorry, I could not generate a response right now.'
        : 'Maaf, saya belum bisa memberikan jawaban saat ini.');

    res.json({ reply, source: 'gemini' });
  } catch (err) {
    console.error('Error POST /api/chat:', err.message);
    res.status(500).json({ message: 'Terjadi kesalahan pada asisten chatbot.' });
  }
});

// ==========================================
// JALANKAN SERVER
// ==========================================
app.listen(PORT, () => {
  console.log(`Server Si-PANDU berjalan di http://localhost:${PORT}`);
});