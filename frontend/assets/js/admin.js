/**
 * Si-PANDU Banggai Laut — Admin Panel Script (Versi Revisi)
 * Modul Pengelolaan:
 *  1. Destinasi & 5 Kategori Resmi (CRUD + Upload Foto + is_featured)
 *  2. Kontak Pelabuhan / WhatsApp (CRUD)
 *  3. Pengaturan Situs (Sambutan Kepala Dinas & Kontak Footer)
 *  Terhubung ke Kontrak REST API Revisi dengan fallback localStorage otomatis.
 */

const API_BASE = (window.location.origin.includes('3000') || window.location.origin.includes('localhost:3000'))
  ? ''
  : 'http://localhost:3000';

const ADMIN_CATEGORIES = [
  { id: 1, slug: 'wisata-bahari-pantai', name_id: 'Wisata Bahari & Pantai', name_en: 'Marine & Beaches' },
  { id: 2, slug: 'danau-wisata-alam', name_id: 'Danau & Wisata Alam', name_en: 'Lakes & Nature' },
  { id: 3, slug: 'budaya-sejarah', name_id: 'Budaya & Sejarah', name_en: 'Culture & Heritage' },
  { id: 4, slug: 'kuliner', name_id: 'Kuliner', name_en: 'Culinary' },
  { id: 5, slug: 'penginapan-hotel', name_id: 'Penginapan / Hotel', name_en: 'Stays & Hotels' }
];

const DEFAULT_ADMIN_DESTINATIONS = [
  {
    id: 1, category_id: 2, category_slug: 'danau-wisata-alam',
    title_id: 'Danau Ubur-Ubur Mbuang-Mbuang', title_en: 'Mbuang-Mbuang Stingless Jellyfish Lake',
    description_id: 'Danau air asin alami di Kepulauan Bokan tempat berenang aman bersama jutaan ubur-ubur emas tanpa sengat.',
    description_en: 'Natural saltwater marine lake in the Bokan Islands home to millions of harmless stingless golden jellyfish.',
    location: 'Desa Mbuang-Mbuang, Kec. Bokan Kepulauan',
    image_url: 'assets/img/hero-banggai-2.jpg',
    price_range: 'Donasi Konservasi Rp 20.000 / orang',
    facilities: ['Dermaga Kayu', 'Pemandu Konservasi Lokal', 'Sewa Pelampung & Snorkel'],
    contact_number: '6282292928800', is_featured: true
  },
  {
    id: 2, category_id: 1, category_slug: 'wisata-bahari-pantai',
    title_id: 'Pasir Timbul Lambangan Pauno', title_en: 'Lambangan Pauno Emerged Sandbar',
    description_id: 'Hamparan pasir putih halus memanjang di tengah air laut biru toska saat air laut surut.',
    description_en: 'Extensive pristine white sandbar emerging in turquoise ocean waters during low tide.',
    location: 'Kecamatan Banggai Selatan',
    image_url: 'assets/img/hero-banggai-1.jpg',
    price_range: 'Gratis / Retribusi Perahu Lokal',
    facilities: ['Spot Foto Panorama', 'Area Berenang Dangkal', 'Perahu Nelayan Lokal'],
    contact_number: '6285241002233', is_featured: true
  },
  {
    id: 3, category_id: 1, category_slug: 'wisata-bahari-pantai',
    title_id: 'Pantai Bontolan & Pulau Bandang', title_en: 'Bontolan Beach & Bandang Island Reef',
    description_id: 'Pantai berpasir putih tenang serta gugusan terumbu karang habitat Banggai Cardinalfish.',
    description_en: 'Calm palm-fringed white sand beach paired with untouched coral reefs.',
    location: 'Bone Baru & Kec. Banggai Tengah',
    image_url: 'assets/img/hero-banggai-3.jpg',
    price_range: 'Rp 5.000 – Rp 15.000 / orang',
    facilities: ['Gazebo Tepi Pantai', 'Kamar Bilas', 'Spot Snorkeling'],
    contact_number: '6285241002233', is_featured: true
  },
  {
    id: 4, category_id: 3, category_slug: 'budaya-sejarah',
    title_id: 'Keraton Kerajaan Banggai', title_en: 'Kingdom of Banggai Royal Palace',
    description_id: 'Istana kayu bersejarah Kerajaan Banggai abad ke-16 dengan singgasana pusaka dan meriam kuno.',
    description_en: 'Historic 16th-century wooden royal palace of the Kingdom of Banggai.',
    location: 'Kelurahan Lompio, Kec. Banggai',
    image_url: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=900',
    price_range: 'Gratis / Donasi Museum',
    facilities: ['Galeri Pusaka', 'Pemandu Adat Lokal', 'Area Parkir'],
    contact_number: '6282299887766', is_featured: false
  },
  {
    id: 5, category_id: 4, category_slug: 'kuliner',
    title_id: 'Sentra Kuliner Sinole & Ikan Bakar Pesisir', title_en: 'Sinole & Coastal Grilled Fish Culinary Center',
    description_id: 'Pusat kuliner malam khas Banggai Laut menyajikan Sinole, Onyop, dan ikan cakalang bakar segar.',
    description_en: 'Authentic coastal culinary hub serving Sinole, Onyop, and fresh grilled skipjack tuna.',
    location: 'Kawasan Pesisir Lompio, Pusat Kota Banggai',
    image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900',
    price_range: 'Rp 25.000 – Rp 65.000 / porsi',
    facilities: ['Meja Tepi Laut', 'Seafood Segar Harian', 'Parkir'],
    contact_number: '6282292928800', is_featured: false
  },
  {
    id: 6, category_id: 5, category_slug: 'penginapan-hotel',
    title_id: 'Hotel & Penginapan Pusat Kota Banggai', title_en: 'Downtown Banggai Comfort Hotel',
    description_id: 'Akomodasi nyaman 5 menit dari Pelabuhan Banggai, kamar ber-AC, WiFi, dan layanan antar-jemput.',
    description_en: 'Comfortable hotel 5 minutes from Banggai Harbor with AC rooms and WiFi.',
    location: 'Kelurahan Banggai, Kec. Banggai',
    image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900',
    price_range: 'Rp 250.000 – Rp 550.000 / malam',
    facilities: ['Kamar Full AC', 'WiFi Kencang', 'Sarapan Pagi', 'Antar-Jemput Pelabuhan'],
    contact_number: '6285241002233', is_featured: false
  }
];

const DEFAULT_ADMIN_HARBORS = [
  {
    id: 1,
    harbor_name: 'Pelabuhan Rakyat Luwuk (Kapal Cepat Express)',
    route_info_id: 'Penyeberangan utama Luwuk ⇄ Pelabuhan Banggai (Kapal Cepat ~2,5 jam)',
    route_info_en: 'Main fast-boat crossing Luwuk ⇄ Banggai Harbor (~2.5 hours)',
    whatsapp_number: '6282292928800',
    default_message: 'Halo petugas Pelabuhan Luwuk, saya ingin menanyakan jadwal keberangkatan kapal cepat terbaru menuju Banggai Laut.',
    service_hours: '07:00 – 17:00 WITA (Setiap Hari)'
  },
  {
    id: 2,
    harbor_name: 'Pelabuhan Feri ASDP Luwuk & Banggai',
    route_info_id: 'Penyeberangan Kapal Feri Ro-Ro Luwuk ⇄ Banggai (Muat penumpang, motor & mobil)',
    route_info_en: 'ASDP Ro-Ro Ferry crossing Luwuk ⇄ Banggai (Passengers, motorbikes & cars)',
    whatsapp_number: '6285241002233',
    default_message: 'Halo petugas ASDP, mohon informasi jadwal keberangkatan Kapal Feri Ro-Ro rute Luwuk - Banggai Laut terkini.',
    service_hours: '08:00 – 18:00 WITA (Setiap Hari)'
  },
  {
    id: 3,
    harbor_name: 'Dermaga Rakyat Banggai (Antar-Pulau & Bokan)',
    route_info_id: 'Akses kapal lokal & perahu wisata Banggai ⇄ Kepulauan Bokan (Mbuang-Mbuang) & Pulau Labobo',
    route_info_en: 'Local island-hopping boats Banggai ⇄ Bokan Islands (Mbuang-Mbuang) & Labobo Island',
    whatsapp_number: '6282299887766',
    default_message: 'Halo petugas Dermaga Banggai, saya ingin menanyakan jadwal perahu antar-pulau menuju Kepulauan Bokan / Mbuang-Mbuang.',
    service_hours: '06:30 – 16:30 WITA (Setiap Hari)'
  }
];

const DEFAULT_ADMIN_SETTINGS = {
  kadis_name: 'Kepala Dinas Pariwisata & Kebudayaan',
  kadis_role_id: 'Dinas Pariwisata dan Kebudayaan Kabupaten Banggai Laut',
  kadis_role_en: 'Department of Tourism and Culture of Banggai Laut Regency',
  kadis_title_id: 'Menyambut Wisatawan di Surga Bahari Tersembunyi Sulawesi Tengah',
  kadis_title_en: "Welcoming Travelers to Central Sulawesi's Hidden Marine Paradise",
  kadis_quote_id: '"Tabea! Selamat datang di portal resmi Si-PANDU. Kabupaten Banggai Laut dianugerahi potensi pariwisata bahari kelas dunia, keindahan danau ubur-ubur langka, kuliner pesisir otentik, serta keluhuran cagar budaya Kerajaan Banggai."',
  kadis_quote_en: '"Tabea! Welcome to the official Si-PANDU portal. Banggai Laut Regency is blessed with world-class marine beauty, rare stingless jellyfish lakes, authentic coastal cuisine, and five-century heritage."',
  kadis_image_url: 'assets/img/kadin.png',
  footer_address: 'Jl. Keraton No. 1, Banggai, Kabupaten Banggai Laut, Sulawesi Tengah',
  footer_email: 'disparbud@banggailautkab.go.id',
  footer_phone: '+62 822-9292-8800',
  footer_info_id: 'Dinas Pariwisata & Kebudayaan Kab. Banggai Laut',
  footer_info_en: 'Department of Tourism & Culture of Banggai Laut'
};

let adminDestinations = [];
let adminHarbors = [];
let adminSettings = { ...DEFAULT_ADMIN_SETTINGS };
let adminToken = '';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAuthHeaders(isJson = true) {
  const headers = {};
  if (isJson) headers['Content-Type'] = 'application/json';
  if (adminToken) headers['Authorization'] = `Bearer ${adminToken}`;
  return headers;
}

function showAdminToast(msg) {
  const toast = document.getElementById('adminToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function getCategoryById(idOrSlug) {
  return ADMIN_CATEGORIES.find(c => String(c.id) === String(idOrSlug) || c.slug === idOrSlug) || ADMIN_CATEGORIES[0];
}

function normalizeAdminDest(raw, idx = 0) {
  const cat = getCategoryById(raw.category_id || raw.category_slug || 1);
  return {
    id: raw.id ?? (idx + 1),
    category_id: cat.id,
    category_slug: cat.slug,
    title_id: raw.title_id || raw.nama_tempat || 'Tanpa Nama',
    title_en: raw.title_en || raw.nama_tempat_en || '',
    description_id: raw.description_id || raw.deskripsi_id || raw.deskripsi || '',
    description_en: raw.description_en || raw.deskripsi_en || '',
    location: raw.location || raw.lokasi || 'Kabupaten Banggai Laut',
    image_url: (raw.image_url || raw.gambar || 'assets/img/hero-banggai-1.jpg').replace(/^\.\.\//, ''),
    price_range: raw.price_range || raw.htm || 'Gratis',
    facilities: Array.isArray(raw.facilities)
      ? raw.facilities
      : (typeof raw.facilities === 'string' ? raw.facilities.split(',').map(s => s.trim()).filter(Boolean) : []),
    contact_number: raw.contact_number || raw.kontak_wa || '6282292928800',
    google_maps_url: raw.google_maps_url || raw.maps_url || '',
    is_featured: Boolean(raw.is_featured)
  };
}

// =========================================================
// 1. INITIALIZATION & NAVIGATION
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initAdminClock();
  loadAdminSessionAndCache();
  initSidebarTabs();
  renderAllAdminViews();
  syncAdminFromBackend();

  const toggleBtn = document.getElementById('sidebarToggleBtn');
  const sidebar = document.getElementById('adminSidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  const btnLogout = document.getElementById('btnLogout');
  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      if (confirm('Keluar dari Panel Admin Si-PANDU?')) {
        localStorage.removeItem('sipandu_admin_session');
        window.location.href = 'login.html';
      }
    });
  }
});

function initAdminClock() {
  const el = document.getElementById('adminLiveClock');
  if (!el) return;
  function tick() {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const wita = new Date(utc + 8 * 3600000);
    el.textContent = `${String(wita.getHours()).padStart(2, '0')}:${String(wita.getMinutes()).padStart(2, '0')}:${String(wita.getSeconds()).padStart(2, '0')} WITA`;
  }
  tick();
  setInterval(tick, 1000);
}

function loadAdminSessionAndCache() {
  try {
    const sess = JSON.parse(localStorage.getItem('sipandu_admin_session') || 'null');
    if (sess) {
      adminToken = sess.token || '';
      const nameEl = document.getElementById('adminNameDisplay');
      if (nameEl) nameEl.textContent = sess.username || 'Admin Disparbud';
    }
  } catch (e) { }

  try {
    const d = JSON.parse(localStorage.getItem('sipandu_admin_destinations') || 'null');
    adminDestinations = Array.isArray(d) && d.length > 0 ? d.map(normalizeAdminDest) : DEFAULT_ADMIN_DESTINATIONS.map(normalizeAdminDest);
  } catch (e) {
    adminDestinations = DEFAULT_ADMIN_DESTINATIONS.map(normalizeAdminDest);
  }

  try {
    const h = JSON.parse(localStorage.getItem('sipandu_admin_harbor_contacts') || 'null');
    adminHarbors = Array.isArray(h) && h.length > 0 ? h : [...DEFAULT_ADMIN_HARBORS];
  } catch (e) {
    adminHarbors = [...DEFAULT_ADMIN_HARBORS];
  }

  try {
    const s = JSON.parse(localStorage.getItem('sipandu_site_settings') || 'null');
    adminSettings = s ? { ...DEFAULT_ADMIN_SETTINGS, ...s } : { ...DEFAULT_ADMIN_SETTINGS };
  } catch (e) {
    adminSettings = { ...DEFAULT_ADMIN_SETTINGS };
  }
}

window.switchAdminTab = function (tabId) {
  document.querySelectorAll('.sidebar-link').forEach(a => a.classList.toggle('active', a.dataset.tab === tabId));
  document.querySelectorAll('.admin-tab-pane').forEach(p => p.classList.toggle('active', p.id === tabId));
  const sidebar = document.getElementById('adminSidebar');
  if (sidebar) sidebar.classList.remove('open');
};

function initSidebarTabs() {
  document.querySelectorAll('.sidebar-link[data-tab]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchAdminTab(link.dataset.tab);
    });
  });
}

function renderAllAdminViews() {
  updateMetrics();
  renderWisataTable();
  renderHarborTable();
  populateSettingsForm();
}

function updateMetrics() {
  const destEl = document.getElementById('statDestinasiCount');
  const featEl = document.getElementById('statFeaturedCount');
  const harborEl = document.getElementById('statHarborCount');
  if (destEl) destEl.textContent = adminDestinations.length;
  if (featEl) featEl.textContent = adminDestinations.filter(d => d.is_featured).length;
  if (harborEl) harborEl.textContent = adminHarbors.length;
}

// =========================================================
// 2. BACKEND SYNC (KONTRAK REST API REVISI)
// =========================================================
async function syncAdminFromBackend() {
  const badge = document.getElementById('liveServerStatusBadge');
  const sysDisplay = document.getElementById('tabSystemStatusDisplay');
  let online = false;

  try {
    const res = await fetch(`${API_BASE}/api/status`);
    if (res.ok) online = true;
  } catch (e) { }

  if (badge) {
    badge.innerHTML = online
      ? `<span style="width:8px;height:8px;border-radius:50%;background:#10b981;display:inline-block;"></span><span style="color:#a7f3d0;">Server Online (Siap Integrasi)</span>`
      : `<span style="width:8px;height:8px;border-radius:50%;background:#f59e0b;display:inline-block;"></span><span style="color:#fde68a;">Mode Preview Lokal (localStorage)</span>`;
  }
  if (sysDisplay) {
    sysDisplay.innerHTML = online
      ? `✅ Server Express aktif di <code>${API_BASE || window.location.origin}</code>. Frontend siap mengonsumsi seluruh endpoint Kontrak API Revisi.`
      : `ℹ️ Backend belum aktif — seluruh perubahan CRUD Destinasi, Kontak Pelabuhan WA, dan Pengaturan Situs tersimpan otomatis di <code>localStorage</code> dan langsung tampil di halaman publik.`;
  }

  // Fetch /api/destinations
  try {
    const res = await fetch(`${API_BASE}/api/destinations`);
    if (res.ok) {
      const json = await res.json();
      const rows = Array.isArray(json) ? json : (Array.isArray(json.data) ? json.data : []);
      if (rows.length > 0) {
        adminDestinations = rows.map(normalizeAdminDest);
        localStorage.setItem('sipandu_admin_destinations', JSON.stringify(adminDestinations));
      }
    }
  } catch (e) { }

  // Fetch /api/harbor-contacts
  try {
    const res = await fetch(`${API_BASE}/api/harbor-contacts`);
    if (res.ok) {
      const json = await res.json();
      const rows = Array.isArray(json) ? json : (Array.isArray(json.data) ? json.data : []);
      if (rows.length > 0) {
        adminHarbors = rows;
        localStorage.setItem('sipandu_admin_harbor_contacts', JSON.stringify(adminHarbors));
      }
    }
  } catch (e) { }

  // Fetch /api/settings
  try {
    const res = await fetch(`${API_BASE}/api/settings`);
    if (res.ok) {
      const json = await res.json();
      const payload = json.data || json;
      if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
        adminSettings = { ...adminSettings, ...payload };
        localStorage.setItem('sipandu_site_settings', JSON.stringify(adminSettings));
      }
    }
  } catch (e) { }

  renderAllAdminViews();
}

// =========================================================
// 3. CRUD DESTINASI & 5 KATEGORI (POST/PUT/DELETE /api/admin/destinations)
// =========================================================
window.renderWisataTable = function () {
  const tbody = document.getElementById('adminWisataTableBody');
  if (!tbody) return;

  const q = (document.getElementById('adminWisataSearch')?.value || '').trim().toLowerCase();
  const catFilter = document.getElementById('adminWisataCategoryFilter')?.value || 'all';

  const list = adminDestinations.filter(d => {
    if (catFilter !== 'all' && d.category_slug !== catFilter) return false;
    if (!q) return true;
    return `${d.title_id} ${d.title_en} ${d.location} ${d.price_range}`.toLowerCase().includes(q);
  });

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 30px; color: #94a3b8;">Belum ada destinasi pada filter ini.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(d => {
    const cat = getCategoryById(d.category_id);
    const thumb = d.image_url.startsWith('http') || d.image_url.startsWith('data:') ? d.image_url : `../${d.image_url}`;
    return `
      <tr>
        <td>#${escapeHtml(d.id)}</td>
        <td><img src="${escapeHtml(thumb)}" alt="" style="width:52px;height:38px;object-fit:cover;border-radius:8px;"></td>
        <td>
          <strong>${escapeHtml(d.title_id)}</strong>
          <div style="font-size:0.76rem;color:#94a3b8;">${escapeHtml(d.title_en || '-')}</div>
        </td>
        <td><span class="table-badge">${escapeHtml(cat.name_id)}</span></td>
        <td>${escapeHtml(d.location)}</td>
        <td>${escapeHtml(d.price_range)}</td>
        <td>${d.is_featured ? '<span class="table-badge" style="background:rgba(16,185,129,0.2);color:#6ee7b7;">★ Unggulan</span>' : '<span style="color:#64748b;font-size:0.8rem;">Reguler</span>'}</td>
        <td>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-table-edit" onclick="openWisataModal(${Number(d.id)})">Edit</button>
            <button type="button" class="btn-table-delete" onclick="deleteWisata(${Number(d.id)})">Hapus</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
};

window.openWisataModal = function (editId = null) {
  const modal = document.getElementById('wisataModalBackdrop');
  const titleEl = document.getElementById('wisataModalTitle');
  const form = document.getElementById('formWisataModal');
  if (!modal || !form) return;
  form.reset();

  if (editId !== null) {
    const item = adminDestinations.find(d => Number(d.id) === Number(editId));
    if (item) {
      titleEl.textContent = 'Edit Destinasi';
      document.getElementById('modalWisataId').value = item.id;
      document.getElementById('modalTitleId').value = item.title_id;
      document.getElementById('modalTitleEn').value = item.title_en;
      document.getElementById('modalCategoryId').value = item.category_id;
      document.getElementById('modalLocation').value = item.location;
      document.getElementById('modalDescId').value = item.description_id;
      document.getElementById('modalDescEn').value = item.description_en;
      document.getElementById('modalPriceRange').value = item.price_range;
      document.getElementById('modalContactNumber').value = item.contact_number;
      document.getElementById('modalFacilities').value = (item.facilities || []).join(', ');
      const mapsInput = document.getElementById('modalGoogleMapsUrl');
      if (mapsInput) mapsInput.value = item.google_maps_url || '';
      document.getElementById('modalImageUrl').value = item.image_url;
      document.getElementById('modalIsFeatured').checked = Boolean(item.is_featured);
    }
  } else {
    titleEl.textContent = 'Tambah Destinasi Baru';
    document.getElementById('modalWisataId').value = '';
  }
  modal.classList.add('open');
};

window.closeWisataModal = function () {
  const modal = document.getElementById('wisataModalBackdrop');
  if (modal) modal.classList.remove('open');
};

window.handleDestinationPhotoUpload = function (input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const urlInput = document.getElementById('modalImageUrl');
    if (urlInput) urlInput.value = reader.result;
    showAdminToast('Foto siap disimpan.');
  };
  reader.readAsDataURL(file);
};

window.submitWisataModal = async function (e) {
  e.preventDefault();
  const editId = document.getElementById('modalWisataId').value;
  const catId = Number(document.getElementById('modalCategoryId').value);
  const cat = getCategoryById(catId);
  const fileInput = document.getElementById('modalImageFile');

  const payload = {
    category_id: cat.id,
    category_slug: cat.slug,
    title_id: document.getElementById('modalTitleId').value.trim(),
    title_en: document.getElementById('modalTitleEn').value.trim() || document.getElementById('modalTitleId').value.trim(),
    description_id: document.getElementById('modalDescId').value.trim(),
    description_en: document.getElementById('modalDescEn').value.trim() || document.getElementById('modalDescId').value.trim(),
    location: document.getElementById('modalLocation').value.trim(),
    price_range: document.getElementById('modalPriceRange').value.trim() || 'Gratis',
    facilities: document.getElementById('modalFacilities').value.split(',').map(s => s.trim()).filter(Boolean),
    contact_number: document.getElementById('modalContactNumber').value.trim() || '6282292928800',
    google_maps_url: (document.getElementById('modalGoogleMapsUrl')?.value || '').trim(),
    image_url: document.getElementById('modalImageUrl').value.trim() || 'assets/img/hero-banggai-1.jpg',
    is_featured: document.getElementById('modalIsFeatured').checked
  };

  // Kirim ke Backend Kontrak API (/api/admin/destinations)
  try {
    const endpoint = editId ? `${API_BASE}/api/admin/destinations/${editId}` : `${API_BASE}/api/admin/destinations`;
    const method = editId ? 'PUT' : 'POST';
    if (fileInput && fileInput.files && fileInput.files[0]) {
      const fd = new FormData();
      Object.entries(payload).forEach(([k, v]) => fd.append(k, Array.isArray(v) ? JSON.stringify(v) : String(v)));
      fd.append('image', fileInput.files[0]);
      await fetch(endpoint, { method, headers: getAuthHeaders(false), body: fd });
    } else {
      await fetch(endpoint, { method, headers: getAuthHeaders(true), body: JSON.stringify(payload) });
    }
  } catch (err) { }

  // Update state lokal & localStorage agar langsung tersinkron ke halaman publik
  if (editId) {
    const idx = adminDestinations.findIndex(d => Number(d.id) === Number(editId));
    if (idx !== -1) adminDestinations[idx] = { ...adminDestinations[idx], ...payload, id: Number(editId) };
  } else {
    const nextId = adminDestinations.reduce((m, d) => Math.max(m, Number(d.id) || 0), 0) + 1;
    adminDestinations.push({ id: nextId, ...payload });
  }
  localStorage.setItem('sipandu_admin_destinations', JSON.stringify(adminDestinations));

  closeWisataModal();
  renderAllAdminViews();
  showAdminToast(editId ? 'Destinasi berhasil diperbarui.' : 'Destinasi baru berhasil ditambahkan.');
};

window.deleteWisata = async function (id) {
  if (!confirm('Hapus destinasi ini dari direktori?')) return;
  try {
    await fetch(`${API_BASE}/api/admin/destinations/${id}`, { method: 'DELETE', headers: getAuthHeaders(false) });
  } catch (e) { }

  adminDestinations = adminDestinations.filter(d => Number(d.id) !== Number(id));
  localStorage.setItem('sipandu_admin_destinations', JSON.stringify(adminDestinations));
  renderAllAdminViews();
  showAdminToast('Destinasi telah dihapus.');
};

// =========================================================
// 4. CRUD KONTAK PELABUHAN WHATSAPP (/api/admin/harbor-contacts)
// =========================================================
window.renderHarborTable = function () {
  const tbody = document.getElementById('adminHarborTableBody');
  if (!tbody) return;

  if (adminHarbors.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 30px; color: #94a3b8;">Belum ada kontak pelabuhan.</td></tr>`;
    return;
  }

  tbody.innerHTML = adminHarbors.map(h => {
    const waLink = `https://wa.me/${String(h.whatsapp_number || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(h.default_message || '')}`;
    return `
      <tr>
        <td><strong>${escapeHtml(h.harbor_name)}</strong></td>
        <td>
          <div>${escapeHtml(h.route_info_id)}</div>
          <div style="font-size:0.76rem;color:#94a3b8;">${escapeHtml(h.route_info_en || '-')}</div>
        </td>
        <td><code>+${escapeHtml(h.whatsapp_number)}</code></td>
        <td>${escapeHtml(h.service_hours || '-')}</td>
        <td style="max-width:220px;font-size:0.8rem;color:#cbd5e1;">${escapeHtml(h.default_message)}</td>
        <td>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <a href="${escapeHtml(waLink)}" target="_blank" rel="noopener noreferrer" class="btn-table-edit" style="text-decoration:none;">Tes WA</a>
            <button type="button" class="btn-table-edit" onclick="openHarborModal(${Number(h.id)})">Edit</button>
            <button type="button" class="btn-table-delete" onclick="deleteHarbor(${Number(h.id)})">Hapus</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
};

window.openHarborModal = function (editId = null) {
  const modal = document.getElementById('harborModalBackdrop');
  const titleEl = document.getElementById('harborModalTitle');
  const form = document.getElementById('formHarborModal');
  if (!modal || !form) return;
  form.reset();

  if (editId !== null) {
    const item = adminHarbors.find(h => Number(h.id) === Number(editId));
    if (item) {
      titleEl.textContent = 'Edit Kontak Pelabuhan (WhatsApp)';
      document.getElementById('modalHarborId').value = item.id;
      document.getElementById('modalHarborName').value = item.harbor_name;
      document.getElementById('modalHarborWa').value = item.whatsapp_number;
      document.getElementById('modalHarborHours').value = item.service_hours || '';
      document.getElementById('modalHarborRouteId').value = item.route_info_id || '';
      document.getElementById('modalHarborRouteEn').value = item.route_info_en || '';
      document.getElementById('modalHarborMessage').value = item.default_message || '';
    }
  } else {
    titleEl.textContent = 'Tambah Kontak Pelabuhan (WhatsApp)';
    document.getElementById('modalHarborId').value = '';
  }
  modal.classList.add('open');
};

window.closeHarborModal = function () {
  const modal = document.getElementById('harborModalBackdrop');
  if (modal) modal.classList.remove('open');
};

window.submitHarborModal = async function (e) {
  e.preventDefault();
  const editId = document.getElementById('modalHarborId').value;
  let wa = document.getElementById('modalHarborWa').value.replace(/[^0-9]/g, '');
  if (wa.startsWith('0')) wa = '62' + wa.slice(1);

  const payload = {
    harbor_name: document.getElementById('modalHarborName').value.trim(),
    whatsapp_number: wa,
    service_hours: document.getElementById('modalHarborHours').value.trim() || '07:00 – 17:00 WITA',
    route_info_id: document.getElementById('modalHarborRouteId').value.trim(),
    route_info_en: document.getElementById('modalHarborRouteEn').value.trim() || document.getElementById('modalHarborRouteId').value.trim(),
    default_message: document.getElementById('modalHarborMessage').value.trim()
  };

  try {
    const endpoint = editId ? `${API_BASE}/api/admin/harbor-contacts/${editId}` : `${API_BASE}/api/admin/harbor-contacts`;
    await fetch(endpoint, { method: editId ? 'PUT' : 'POST', headers: getAuthHeaders(true), body: JSON.stringify(payload) });
  } catch (err) { }

  if (editId) {
    const idx = adminHarbors.findIndex(h => Number(h.id) === Number(editId));
    if (idx !== -1) adminHarbors[idx] = { ...adminHarbors[idx], ...payload, id: Number(editId) };
  } else {
    const nextId = adminHarbors.reduce((m, h) => Math.max(m, Number(h.id) || 0), 0) + 1;
    adminHarbors.push({ id: nextId, ...payload });
  }
  localStorage.setItem('sipandu_admin_harbor_contacts', JSON.stringify(adminHarbors));

  closeHarborModal();
  renderAllAdminViews();
  showAdminToast(editId ? 'Kontak pelabuhan diperbarui.' : 'Kontak pelabuhan baru ditambahkan.');
};

window.deleteHarbor = async function (id) {
  if (!confirm('Hapus kontak pelabuhan ini?')) return;
  try {
    await fetch(`${API_BASE}/api/admin/harbor-contacts/${id}`, { method: 'DELETE', headers: getAuthHeaders(false) });
  } catch (e) { }

  adminHarbors = adminHarbors.filter(h => Number(h.id) !== Number(id));
  localStorage.setItem('sipandu_admin_harbor_contacts', JSON.stringify(adminHarbors));
  renderAllAdminViews();
  showAdminToast('Kontak pelabuhan dihapus.');
};

// =========================================================
// 5. PENGATURAN SITUS (PUT /api/admin/settings)
// =========================================================
function populateSettingsForm() {
  const map = {
    settingKadisName: adminSettings.kadis_name,
    settingKadisImage: adminSettings.kadis_image_url,
    settingKadisRoleId: adminSettings.kadis_role_id,
    settingKadisRoleEn: adminSettings.kadis_role_en,
    settingKadisTitleId: adminSettings.kadis_title_id,
    settingKadisTitleEn: adminSettings.kadis_title_en,
    settingKadisQuoteId: adminSettings.kadis_quote_id,
    settingKadisQuoteEn: adminSettings.kadis_quote_en,
    settingFooterAddress: adminSettings.footer_address,
    settingFooterEmail: adminSettings.footer_email,
    settingFooterPhone: adminSettings.footer_phone,
    settingFooterInfoId: adminSettings.footer_info_id,
    settingFooterInfoEn: adminSettings.footer_info_en
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val || '';
  });
}

window.handleSettingsPhotoUpload = function (input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const el = document.getElementById('settingKadisImage');
    if (el) el.value = reader.result;
    showAdminToast('Foto Kepala Dinas siap disimpan.');
  };
  reader.readAsDataURL(file);
};

window.submitSiteSettings = async function (e) {
  e.preventDefault();
  const payload = {
    kadis_name: document.getElementById('settingKadisName').value.trim(),
    kadis_image_url: document.getElementById('settingKadisImage').value.trim() || 'assets/img/kadin.png',
    kadis_role_id: document.getElementById('settingKadisRoleId').value.trim(),
    kadis_role_en: document.getElementById('settingKadisRoleEn').value.trim(),
    kadis_title_id: document.getElementById('settingKadisTitleId').value.trim(),
    kadis_title_en: document.getElementById('settingKadisTitleEn').value.trim(),
    kadis_quote_id: document.getElementById('settingKadisQuoteId').value.trim(),
    kadis_quote_en: document.getElementById('settingKadisQuoteEn').value.trim(),
    footer_address: document.getElementById('settingFooterAddress').value.trim(),
    footer_email: document.getElementById('settingFooterEmail').value.trim(),
    footer_phone: document.getElementById('settingFooterPhone').value.trim(),
    footer_info_id: document.getElementById('settingFooterInfoId').value.trim(),
    footer_info_en: document.getElementById('settingFooterInfoEn').value.trim()
  };

  try {
    await fetch(`${API_BASE}/api/admin/settings`, {
      method: 'PUT',
      headers: getAuthHeaders(true),
      body: JSON.stringify(payload)
    });
  } catch (err) { }

  adminSettings = { ...adminSettings, ...payload };
  localStorage.setItem('sipandu_site_settings', JSON.stringify(adminSettings));
  showAdminToast('Pengaturan Situs & Sambutan Kepala Dinas berhasil disimpan.');
};
