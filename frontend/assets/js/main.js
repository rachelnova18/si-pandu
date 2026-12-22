/**
 * SI-PANDU Banggai Laut — Main Frontend Engine (Versi Revisi)
 * Fitur Utama:
 *  - 5 Kategori Resmi Destinasi (Bahari & Pantai, Danau & Alam, Budaya & Sejarah, Kuliner, Penginapan/Hotel)
 *  - Dwibahasa Penuh (ID | EN)
 *  - Integrasi WhatsApp Click-to-Chat Kontak Pelabuhan (pengganti jadwal kapal statis)
 *  - Floating Chatbot Asisten Wisata Si-PANDU (POST /api/chat + fallback cerdas)
 *  - Pengaturan Situs Dinamis (Sambutan Kepala Dinas & Kontak Footer via GET /api/settings)
 *  - Siap Integrasi Kontrak REST API Revisi (/api/categories, /api/destinations, /api/harbor-contacts, /api/settings, /api/chat)
 */

const API_BASE = (window.location.origin.includes('3000') || window.location.origin.includes('localhost:3000'))
  ? ''
  : 'http://localhost:3000';

// =========================================================
// 1. KAMUS MULTI-BAHASA (ID & EN)
// =========================================================
const TRANSLATIONS = {
  id: {
    navHome: "Beranda",
    navDestinasi: "Destinasi",
    navHarbor: "Kontak Pelabuhan",
    navWaCta: "WhatsApp Pelabuhan",
    navAbout: "Tentang Balut",
    navFacts: "Fakta Menarik",
    navStandards: "Standar Pelayanan",
    navSambutan: "Sambutan Kepala Dinas",
    logoSub: "BANGGAI LAUT • THE SPIRIT OF BENGGAWI",

    heroVideoTitle: "Jelajahi Pesona Banggai Laut",
    heroVideoSub: "Etalase resmi wisata bahari, danau ubur-ubur tanpa sengat, warisan Kerajaan Banggai, kuliner khas, dan penginapan terbaik di Sulawesi Tengah.",
    heroBtnExplore: "Jelajahi Destinasi ➔",
    hgTopLabel: "01 Banggai Laut",
    hgViewAll: "Lihat Semua Destinasi ➔",
    showcaseEyebrow: "ETALASE PARIWISATA BAHARI",
    showcaseTitle: "Destinasi Pilihan Banggai Laut",
    catAll: "Semua",
    catBahari: "Wisata Bahari & Pantai",
    catDanau: "Danau & Wisata Alam",
    catBudaya: "Budaya & Sejarah",
    catKuliner: "Kuliner",
    catPenginapan: "Penginapan / Hotel",
    turtlePillOutline: "Lihat Seluruh Katalog Destinasi ➔",

    harborBannerTitle: "Akses Penyeberangan ke Banggai Laut",
    harborBannerDesc: "Perjalanan laut menuju Banggai Laut dilayani melalui Pelabuhan Luwuk. Karena jadwal kapal menyesuaikan kondisi cuaca dan operasional harian, silakan hubungi kontak resmi berikut untuk jadwal terbaru.",
    harborBannerBtn: "Tanya Jadwal Kapal via WhatsApp",
    footerHarborWa: "💬 Info Kapal Pelabuhan Luwuk (WhatsApp)",

    introTitle: "Tentang Banggai Laut (Balut)",
    aboutBalutHeadline: "Keindahan Alami di Jazirah Timur Sulawesi Tengah",
    aboutBalutP1: "Kabupaten Banggai Laut merupakan daerah kepulauan tropis di Sulawesi Tengah yang menyimpan pesona wisata bahari kelas dunia, perairan biru jernih berpasir putih, serta laguna air asin terlindung di Kepulauan Bokan tempat jutaan ubur-ubur emas tanpa sengat hidup berdampingan secara alami.",
    aboutBalutP2: "Banggai Laut juga merupakan habitat asli satu-satunya di dunia bagi ikan hias laut endemik langka Banggai Cardinalfish (Pterapogon kauderni), serta pusat peradaban kemaritiman Keraton Kerajaan Banggai yang telah berdiri kokoh menjaga kearifan lokal sejak abad ke-16.",
    aboutBalutBtn: "Jelajahi Direktori Wisata ➔",
    aboutBalutHarborLink: "Hubungi WhatsApp Pelabuhan",
    stat1Num: "200+",
    stat1Label: "Gugusan Pulau",
    stat2Num: "94%",
    stat2Label: "Wilayah Laut",
    stat3Num: "WITA",
    stat3Label: "Zona Waktu (UTC+8)",

    funFactsTitle: "Fakta Menarik (Fun Facts) Banggai Laut",
    factPill1: "Endemik Dunia",
    fact1Title: "Rumah Banggai Cardinalfish",
    fact1Desc: "Habitat asli satu-satunya di dunia bagi ikan hias laut eksotis Banggai Cardinalfish (Pterapogon kauderni).",
    factPill2: "Keajaiban Ekologi",
    fact2Title: "Ubur-Ubur Tanpa Sengat",
    fact2Desc: "Danau air asin tersembunyi di Kepulauan Bokan tempat ribuan ubur-ubur tanpa sengat hidup berdampingan secara damai.",
    factPill3: "Cagar Budaya 5 Abad",
    fact3Title: "Pusat Kerajaan Banggai",
    fact3Desc: "Pusat peradaban maritim bersejarah Kerajaan Banggai dengan keraton dan tradisi adat luhur berusia lima abad.",
    factPill4: "Zona Waktu WITA",
    fact4Title: "Matahari Terbit Lebih Awal",
    fact4Desc: "Berada tepat di zona WITA, mentari pagi terbit satu jam lebih awal menyinari gugusan kepulauan eksotis ini.",

    commitTitle: "Komitmen & Standar Layanan Si-PANDU",
    commitLead: "Menghadirkan ekosistem informasi pariwisata bahari, budaya, kuliner, dan penginapan yang resmi dan terpercaya di Kabupaten Banggai Laut.",
    pillar1Title: "Informasi Resmi Terverifikasi",
    pillar1Desc: "Seluruh direktori wisata, kuliner, penginapan, dan kontak pelabuhan dikurasi langsung oleh Dinas Pariwisata dan Kebudayaan.",
    pillar2Title: "Ekowisata & Konservasi Berkelanjutan",
    pillar2Desc: "Menjaga kelestarian ubur-ubur langka, Banggai Cardinalfish, dan terumbu karang kepulauan melalui panduan ekowisata bertanggung jawab.",
    pillar3Title: "Asisten AI & Kontak WhatsApp Langsung",
    pillar3Desc: "Dilengkapi Chatbot Asisten Wisata berbasis AI dan akses WhatsApp langsung ke petugas pelabuhan untuk informasi operasional terkini.",

    kadisEyebrow: "SAMBUTAN KEPALA DINAS",
    kadisName: "Kepala Dinas Pariwisata & Kebudayaan",
    kadisRole: "Dinas Pariwisata dan Kebudayaan Kabupaten Banggai Laut",
    kadisTitle: "Menyambut Wisatawan di Surga Bahari Tersembunyi Sulawesi Tengah",
    kadisQuote: "\"Tabea! Selamat datang di portal resmi Si-PANDU. Kabupaten Banggai Laut dianugerahi potensi pariwisata bahari kelas dunia, keindahan danau ubur-ubur langka, kuliner pesisir otentik, serta keluhuran cagar budaya Kerajaan Banggai yang berusia lima abad. Melalui platform digital Dinas Pariwisata dan Kebudayaan ini, kami berkomitmen menghadirkan panduan destinasi yang ramah, akurat, dan terintegrasi demi kenyamanan kunjungan Anda.\"",

    katalogHeroSubtitle: "Katalog Lengkap Kepulauan",
    katalogHeroTitle: "Direktori Destinasi, Kuliner & Penginapan",
    katalogHeroDesc: "Jelajahi wisata bahari & pantai, danau & wisata alam, budaya & sejarah, kuliner khas lokal, hingga rekomendasi penginapan dan hotel di Kabupaten Banggai Laut.",
    searchPlaceholder: "Cari pantai, danau ubur-ubur, keraton, kuliner sinole, atau penginapan...",

    detailGalleryLabel: "Galeri Foto (Klik untuk Melihat):",
    detailAboutTitle: "Tentang Destinasi",
    detailHighlightsTitle: "Daya Tarik Utama",
    detailFacilitiesTitle: "Fasilitas Tersedia",
    detailMapTitle: "Peta Lokasi",
    detailInfoTitle: "Informasi Kunjungan",
    infoCategory: "Kategori",
    infoLocation: "Lokasi",
    infoPriceRange: "Kisaran Harga / HTM",
    infoHours: "Jam Operasional",
    harborAccessMiniTitle: "Informasi Akses Pelabuhan",
    harborAccessMiniDesc: "Butuh info jadwal kapal terbaru menuju Banggai Laut? Hubungi langsung petugas resmi pelabuhan via WhatsApp.",
    viewHarborContacts: "Lihat Kontak WhatsApp Pelabuhan ➔",
    btnWaQuick: "💬 Hubungi via WhatsApp",
    btnGmaps: "Buka di Google Maps ↗",
    btnShare: "Salin Tautan Destinasi",
    btnShareWa: "Kirim Rekomendasi ke WhatsApp ↗",
    btnBackHome: "← Kembali ke Katalog Destinasi",
    relatedTitle: "Destinasi Menarik Lainnya",
    destBtnDetail: "Lihat Detail ➔",
    copiedToast: "Tautan berhasil disalin!",

    footerAbout: "Sistem Informasi Pariwisata Terpadu resmi milik Dinas Pariwisata dan Kebudayaan Kabupaten Banggai Laut, Provinsi Sulawesi Tengah.",
    footerNavTitle: "Navigasi Lengkap",
    footerCatTitle: "Kategori Wisata",
    footerOfficeTitle: "Kontak Resmi Dinas",
    footerOfficeInfo: "Dinas Pariwisata & Kebudayaan Kab. Banggai Laut",
    footerAdminLink: "Portal Admin",
    footerRights: "© 2026 Pemerintah Kabupaten Banggai Laut • Dinas Pariwisata dan Kebudayaan. All rights reserved.",

    chatbotTrigger: "Tanya Si-PANDU",
    chatbotTitle: "Asisten Wisata Si-PANDU",
    chatbotStatus: "Online • Siap membantu",
    chatbotPlaceholder: "Tanyakan destinasi, kuliner, penginapan, atau pelabuhan...",
    chipBeach: "Rekomendasi pantai?",
    chipStay: "Info penginapan?",
    chipAccess: "Cara ke Banggai Laut?",
    chatbotWelcome: "Tabea! Selamat datang di <strong>Asisten Wisata Si-PANDU</strong>. Saya siap membantu informasi destinasi wisata, budaya, kuliner khas, penginapan, hingga kontak WhatsApp resmi pelabuhan di Kabupaten Banggai Laut. Ada yang ingin ditanyakan?"
  },
  en: {
    navHome: "Home",
    navDestinasi: "Destinations",
    navHarbor: "Harbor Contacts",
    navWaCta: "Harbor WhatsApp",
    navAbout: "About Balut",
    navFacts: "Fun Facts",
    navStandards: "Service Standards",
    navSambutan: "Official Greeting",
    logoSub: "BANGGAI LAUT • THE SPIRIT OF BENGGAWI",

    heroVideoTitle: "Explore the Wonders of Banggai Laut",
    heroVideoSub: "Official showcase of marine tourism, stingless jellyfish lakes, Banggai Kingdom heritage, coastal culinary, and stays in Central Sulawesi.",
    heroBtnExplore: "Explore Destinations ➔",
    hgTopLabel: "01 Banggai Laut",
    hgViewAll: "View All Destinations ➔",
    showcaseEyebrow: "CURATED ARCHIPELAGO SHOWCASE",
    showcaseTitle: "Featured Banggai Laut Destinations",
    catAll: "All",
    catBahari: "Marine & Beaches",
    catDanau: "Lakes & Nature",
    catBudaya: "Culture & Heritage",
    catKuliner: "Culinary",
    catPenginapan: "Stays & Hotels",
    turtlePillOutline: "Explore Full Destination Catalog ➔",

    harborBannerTitle: "Sea Crossing Access to Banggai Laut",
    harborBannerDesc: "Sea crossings to Banggai Laut operate via Luwuk Harbor. Because boat schedules adjust daily to weather and port operations, please contact the official harbor desk below for the latest departures.",
    harborBannerBtn: "Ask Boat Schedule via WhatsApp",
    footerHarborWa: "💬 Luwuk Harbor Boat Info (WhatsApp)",

    introTitle: "About Banggai Laut (Balut)",
    aboutBalutHeadline: "Natural Beauty on the Eastern Peninsula of Central Sulawesi",
    aboutBalutP1: "Banggai Laut Regency is a tropical archipelago in Central Sulawesi boasting world-class marine attractions, crystal-clear turquoise beaches, and a protected marine lake in the Bokan Islands home to millions of stingless golden jellyfish.",
    aboutBalutP2: "It is also the world's only native habitat of the rare endemic Banggai Cardinalfish (Pterapogon kauderni), as well as the historical maritime center of the 16th-century Kingdom of Banggai Royal Palace.",
    aboutBalutBtn: "Explore Tourism Directory ➔",
    aboutBalutHarborLink: "Contact Harbor WhatsApp",
    stat1Num: "200+",
    stat1Label: "Tropical Islands",
    stat2Num: "94%",
    stat2Label: "Marine Waters",
    stat3Num: "WITA",
    stat3Label: "Time Zone (UTC+8)",

    funFactsTitle: "Banggai Laut Fun Facts",
    factPill1: "World Endemic",
    fact1Title: "Home of Banggai Cardinalfish",
    fact1Desc: "The sole natural habitat on Earth for the striking endemic Banggai Cardinalfish (Pterapogon kauderni).",
    factPill2: "Ecological Wonder",
    fact2Title: "Stingless Jellyfish Lake",
    fact2Desc: "A secluded saltwater lake in the Bokan Islands where thousands of harmless golden jellyfish thrive peacefully.",
    factPill3: "5-Century Heritage",
    fact3Title: "Seat of Banggai Kingdom",
    fact3Desc: "A five-century maritime heritage center preserving the historic Banggai Royal Palace and ancestral traditions.",
    factPill4: "WITA Time Zone",
    fact4Title: "Earlier Tropical Sunrise",
    fact4Desc: "Located in Central Indonesia Time (UTC+8), morning sunlight illuminates the archipelago an hour earlier than western Indonesia.",

    commitTitle: "Si-PANDU Service Standards & Commitment",
    commitLead: "Delivering an official, reliable digital showcase for marine tourism, heritage, local culinary, and stays across Banggai Laut Regency.",
    pillar1Title: "Official Verified Information",
    pillar1Desc: "All destination directories, local culinary spots, accommodations, and harbor contacts are curated directly by the Tourism Office.",
    pillar2Title: "Sustainable Ecotourism",
    pillar2Desc: "Protecting rare stingless jellyfish, Banggai Cardinalfish, and coral reefs through responsible eco-travel guidance.",
    pillar3Title: "AI Tourism Assistant & Direct WhatsApp",
    pillar3Desc: "Equipped with a friendly AI Tourism Chatbot and direct WhatsApp links to official harbor officers for real-time sea crossing updates.",

    kadisEyebrow: "OFFICIAL GREETING",
    kadisName: "Head of Tourism & Culture Office",
    kadisRole: "Department of Tourism and Culture of Banggai Laut Regency",
    kadisTitle: "Welcoming Travelers to Central Sulawesi's Hidden Marine Paradise",
    kadisQuote: "\"Tabea! Welcome to the official Si-PANDU portal. Banggai Laut Regency is blessed with world-class marine beauty, rare stingless jellyfish lakes, authentic coastal cuisine, and the five-century heritage of the Kingdom of Banggai. Through this official platform, we are committed to providing accurate, friendly, and integrated tourism information for your memorable visit.\"",

    katalogHeroSubtitle: "Complete Archipelago Catalog",
    katalogHeroTitle: "Destinations, Culinary & Stays Directory",
    katalogHeroDesc: "Discover marine & beaches, lakes & nature, culture & heritage, authentic local culinary, and accommodations across Banggai Laut Regency.",
    searchPlaceholder: "Search beaches, jellyfish lake, royal palace, Sinole culinary, or hotels...",

    detailGalleryLabel: "Photo Gallery (Click to Preview):",
    detailAboutTitle: "About This Place",
    detailHighlightsTitle: "Main Highlights",
    detailFacilitiesTitle: "Available Facilities",
    detailMapTitle: "Location Map",
    detailInfoTitle: "Visitor Information",
    infoCategory: "Category",
    infoLocation: "Location",
    infoPriceRange: "Price Range / Admission",
    infoHours: "Operating Hours",
    harborAccessMiniTitle: "Harbor Access Information",
    harborAccessMiniDesc: "Need the latest boat departure schedule to Banggai Laut? Reach official harbor staff directly on WhatsApp.",
    viewHarborContacts: "View Harbor WhatsApp Contacts ➔",
    btnWaQuick: "💬 Chat via WhatsApp",
    btnGmaps: "Open in Google Maps ↗",
    btnShare: "Copy Destination Link",
    btnShareWa: "Share to WhatsApp ↗",
    btnBackHome: "← Back to Destinations Catalog",
    relatedTitle: "Other Interesting Places",
    destBtnDetail: "View Details ➔",
    copiedToast: "Link copied to clipboard!",

    footerAbout: "Official Integrated Tourism Information System of the Department of Tourism and Culture of Banggai Laut Regency, Central Sulawesi.",
    footerNavTitle: "Full Navigation",
    footerCatTitle: "Tourism Categories",
    footerOfficeTitle: "Official Office Contacts",
    footerOfficeInfo: "Department of Tourism & Culture of Banggai Laut",
    footerAdminLink: "Admin Portal",
    footerRights: "© 2026 Government of Banggai Laut Regency • Department of Tourism and Culture. All rights reserved.",

    chatbotTrigger: "Ask Si-PANDU",
    chatbotTitle: "Si-PANDU Travel Assistant",
    chatbotStatus: "Online • Ready to help you",
    chatbotPlaceholder: "Ask about beaches, culinary, hotels, or harbor contacts...",
    chipBeach: "Beach recommendations?",
    chipStay: "Hotel & stays info?",
    chipAccess: "How to reach Banggai Laut?",
    chatbotWelcome: "Hello, Tabea! I am the <strong>Si-PANDU Travel Assistant</strong>. I can recommend marine spots, jellyfish lakes, cultural heritage, local culinary, hotels, and connect you to official harbor WhatsApp contacts in Banggai Laut. How can I help you today?"
  }
};

// =========================================================
// 2. DATA DEFAULT RESMI (5 KATEGORI, DESTINASI, KONTAK PELABUHAN, SETTINGS)
//    Berfungsi otomatis sebagai fallback bila Backend belum diupdate
// =========================================================
const DEFAULT_CATEGORIES = [
  { id: 1, slug: 'wisata-bahari-pantai', name_id: 'Wisata Bahari & Pantai', name_en: 'Marine & Beaches' },
  { id: 2, slug: 'danau-wisata-alam', name_id: 'Danau & Wisata Alam', name_en: 'Lakes & Nature' },
  { id: 3, slug: 'budaya-sejarah', name_id: 'Budaya & Sejarah', name_en: 'Culture & Heritage' },
  { id: 4, slug: 'kuliner', name_id: 'Kuliner', name_en: 'Culinary' },
  { id: 5, slug: 'penginapan-hotel', name_id: 'Penginapan / Hotel', name_en: 'Stays & Hotels' }
];

const DEFAULT_DESTINATIONS = [
  {
    id: 1,
    category_id: 2,
    category_slug: 'danau-wisata-alam',
    title_id: 'Danau Ubur-Ubur Mbuang-Mbuang',
    title_en: 'Mbuang-Mbuang Stingless Jellyfish Lake',
    description_id: 'Danau air asin alami di Kepulauan Bokan tempat berenang aman bersama jutaan ubur-ubur emas tanpa sengat di tengah hutan karst yang terlindungi.',
    description_en: 'Natural saltwater marine lake in the Bokan Islands where visitors swim peacefully among millions of harmless stingless golden jellyfish.',
    location: 'Desa Mbuang-Mbuang, Kec. Bokan Kepulauan',
    location_en: 'Mbuang-Mbuang Village, Bokan Islands District',
    image_url: 'assets/img/hero-banggai-2.jpg',
    gallery: ['assets/img/hero-banggai-2.jpg', 'assets/img/hero-banggai-1.jpg'],
    price_range: 'Donasi Konservasi Rp 20.000 / orang',
    price_range_en: 'Conservation Donation IDR 20,000 / person',
    facilities: ['Dermaga Kayu', 'Pemandu Konservasi Lokal', 'Sewa Pelampung & Snorkel', 'Gazebo Istirahat'],
    facilities_en: ['Wooden Jetty', 'Local Conservation Guide', 'Snorkel & Life Vest Rental', 'Rest Gazebos'],
    contact_number: '6282292928800',
    hours: '07:00 - 17:00 WITA',
    is_featured: true
  },
  {
    id: 2,
    category_id: 1,
    category_slug: 'wisata-bahari-pantai',
    title_id: 'Pasir Timbul Lambangan Pauno',
    title_en: 'Lambangan Pauno Emerged Sandbar',
    description_id: 'Hamparan pasir putih halus memanjang di tengah air laut biru toska sebening kaca yang muncul memukau saat air laut surut.',
    description_en: 'Extensive pristine white sandbar emerging dramatically amidst crystal-clear turquoise ocean waters during low tide.',
    location: 'Kecamatan Banggai Selatan',
    location_en: 'South Banggai District',
    image_url: 'assets/img/hero-banggai-1.jpg',
    gallery: ['assets/img/hero-banggai-1.jpg', 'assets/img/hero-banggai-3.jpg'],
    price_range: 'Gratis / Retribusi Perahu Lokal',
    price_range_en: 'Free Admission / Local Boat Transfer',
    facilities: ['Spot Foto Panorama 360°', 'Area Berenang Dangkal', 'Perahu Nelayan Lokal'],
    facilities_en: ['360° Scenic Photo Spot', 'Shallow Swimming Lagoon', 'Local Boat Access'],
    contact_number: '6285241002233',
    hours: '06:00 - 18:00 WITA',
    is_featured: true
  },
  {
    id: 3,
    category_id: 1,
    category_slug: 'wisata-bahari-pantai',
    title_id: 'Pantai Bontolan & Pulau Bandang',
    title_en: 'Bontolan Beach & Bandang Island Reef',
    description_id: 'Pantai berpasir putih tenang dengan jajaran pohon kelapa serta gugusan terumbu karang perawan habitat Banggai Cardinalfish untuk snorkeling.',
    description_en: 'Calm palm-fringed white sand beach paired with untouched Coral Triangle reefs and native Banggai Cardinalfish snorkeling spots.',
    location: 'Bone Baru & Kec. Banggai Tengah',
    location_en: 'Bone Baru & Central Banggai District',
    image_url: 'assets/img/hero-banggai-3.jpg',
    gallery: ['assets/img/hero-banggai-3.jpg', 'assets/img/hero-banggai-1.jpg'],
    price_range: 'Rp 5.000 – Rp 15.000 / orang',
    price_range_en: 'IDR 5,000 – 15,000 / person',
    facilities: ['Gazebo Tepi Pantai', 'Kamar Bilas Air Tawar', 'Warung Kelapa Muda', 'Spot Snorkeling'],
    facilities_en: ['Beachfront Gazebos', 'Freshwater Showers', 'Fresh Coconut Stalls', 'Snorkeling Reef'],
    contact_number: '6285241002233',
    hours: '06:30 - 18:00 WITA',
    is_featured: true
  },
  {
    id: 4,
    category_id: 3,
    category_slug: 'budaya-sejarah',
    title_id: 'Keraton Kerajaan Banggai',
    title_en: 'Kingdom of Banggai Royal Palace',
    description_id: 'Pusat peradaban dan istana kayu bersejarah Kerajaan Banggai abad ke-16 dengan singgasana pusaka, sepasang meriam kuno, dan tradisi adat Malabot Tumbe.',
    description_en: 'Historic 16th-century wooden royal palace of the Kingdom of Banggai preserving royal relics, ancient twin cannons, and Malabot Tumbe heritage.',
    location: 'Kelurahan Lompio, Kec. Banggai',
    location_en: 'Lompio Village, Banggai District',
    image_url: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=900',
    gallery: ['https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200'],
    price_range: 'Gratis / Donasi Museum',
    price_range_en: 'Free / Museum Donation',
    facilities: ['Galeri Pusaka Kerajaan', 'Pemandu Adat Lokal', 'Area Parkir Luas', 'Toilet Bersih'],
    facilities_en: ['Royal Relics Gallery', 'Local Cultural Guide', 'Spacious Parking', 'Restrooms'],
    contact_number: '6282299887766',
    hours: '08:00 - 16:30 WITA',
    is_featured: false
  },
  {
    id: 5,
    category_id: 2,
    category_slug: 'danau-wisata-alam',
    title_id: 'Air Terjun Matube',
    title_en: 'Matube Rainforest Waterfall',
    description_id: 'Air terjun alami berair sejuk jernih yang mengalir di tengah rimbunnya hutan tropis Pulau Banggai, cocok untuk wisata alam keluarga.',
    description_en: 'Refreshing crystal-clear freshwater waterfall nestled within lush tropical rainforest on Banggai Island, ideal for nature retreats.',
    location: 'Desa Matube, Kec. Banggai',
    location_en: 'Matube Village, Banggai District',
    image_url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900',
    gallery: ['https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200'],
    price_range: 'Rp 5.000 / orang',
    price_range_en: 'IDR 5,000 / person',
    facilities: ['Kolam Alami', 'Jalur Trekking Ringan', 'Gazebo Kayu', 'Area Parkir'],
    facilities_en: ['Natural Pool', 'Easy Trekking Trail', 'Wooden Gazebos', 'Parking Area'],
    contact_number: '6285241002233',
    hours: '08:00 - 17:00 WITA',
    is_featured: false
  },
  {
    id: 6,
    category_id: 3,
    category_slug: 'budaya-sejarah',
    title_id: 'Cagar Makam Raja-Raja Banggai',
    title_en: 'Royal Tombs of Banggai Kings',
    description_id: 'Kompleks cagar budaya pemakaman para raja dan bangsawan Kerajaan Banggai yang sarat nilai sejarah perkembangan Islam dan maritim di Teluk Tolo.',
    description_en: 'Sacred heritage complex of the Banggai Kingdom monarchs reflecting centuries of maritime and cultural history across Tolo Gulf.',
    location: 'Kelurahan Lompio, Kec. Banggai',
    location_en: 'Lompio Village, Banggai District',
    image_url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=900',
    gallery: ['https://images.unsplash.com/photo-1548013146-72479768bada?w=1200'],
    price_range: 'Gratis / Donasi Pemeliharaan',
    price_range_en: 'Free / Maintenance Donation',
    facilities: ['Juru Kunci & Pemandu Sejarah', 'Area Ziarah Teduh', 'Musholla'],
    facilities_en: ['Site Caretaker & Guide', 'Shaded Heritage Grounds', 'Prayer Room'],
    contact_number: '6282299887766',
    hours: '08:00 - 17:00 WITA',
    is_featured: false
  },
  {
    id: 7,
    category_id: 4,
    category_slug: 'kuliner',
    title_id: 'Sentra Kuliner Sinole & Ikan Bakar Pesisir',
    title_en: 'Sinole & Coastal Grilled Fish Culinary Center',
    description_id: 'Pusat kuliner malam khas Banggai Laut yang menyajikan Sinole (olahan sagu sangrai kelapa), Onyop, ikan cakalang bakar segar, dan sambal dabu-dabu.',
    description_en: 'Authentic Banggai Laut coastal food hub serving toasted coconut sago Sinole, Onyop, freshly caught grilled skipjack tuna, and spicy dabu-dabu.',
    location: 'Kawasan Pesisir Lompio, Pusat Kota Banggai',
    location_en: 'Lompio Waterfront, Downtown Banggai',
    image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900',
    gallery: ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200'],
    price_range: 'Rp 25.000 – Rp 65.000 / porsi',
    price_range_en: 'IDR 25,000 – 65,000 / serving',
    facilities: ['Meja Tepi Laut', 'Seafood Segar Harian', 'Parkir Motor & Mobil', 'Layanan Pesan Antar Lokal'],
    facilities_en: ['Seafront Seating', 'Daily Fresh Seafood', 'Parking Area', 'Local Takeaway'],
    contact_number: '6282292928800',
    hours: '11:00 - 22:00 WITA',
    is_featured: false
  },
  {
    id: 8,
    category_id: 4,
    category_slug: 'kuliner',
    title_id: 'Warung Kopi & Jajanan Tradisional Banggai',
    title_en: 'Traditional Banggai Coffee & Local Snacks',
    description_id: 'Tempat santai warga dan wisatawan menikmati kopi lokal Sulawesi, pisang goroho sambal roa, serta kue tradisional khas pesisir Banggai.',
    description_en: 'Cozy hangout serving Sulawesi coffee, crispy goroho banana with smoked roa chili dip, and traditional coastal pastries.',
    location: 'Jl. Pelabuhan Banggai, Kec. Banggai',
    location_en: 'Banggai Harbor Street, Banggai District',
    image_url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900',
    gallery: ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200'],
    price_range: 'Rp 15.000 – Rp 40.000 / orang',
    price_range_en: 'IDR 15,000 – 40,000 / person',
    facilities: ['WiFi Gratis', 'Area Santai Semi-Outdoor', 'Colokan Listrik', 'Dekat Pelabuhan'],
    facilities_en: ['Free WiFi', 'Semi-Outdoor Lounge', 'Power Outlets', 'Near Harbor'],
    contact_number: '6282292928800',
    hours: '07:00 - 22:00 WITA',
    is_featured: false
  },
  {
    id: 9,
    category_id: 5,
    category_slug: 'penginapan-hotel',
    title_id: 'Hotel & Penginapan Pusat Kota Banggai',
    title_en: 'Downtown Banggai Comfort Hotel',
    description_id: 'Akomodasi nyaman dan strategis hanya 5 menit dari Pelabuhan Banggai dan pusat kuliner malam, dilengkapi kamar ber-AC, WiFi, serta layanan sewa kendaraan.',
    description_en: 'Strategic comfortable stay just 5 minutes from Banggai Harbor and waterfront dining, featuring air-conditioned rooms, WiFi, and local transport assistance.',
    location: 'Kelurahan Banggai, Kec. Banggai',
    location_en: 'Banggai Town Center, Banggai District',
    image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900',
    gallery: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200'],
    price_range: 'Rp 250.000 – Rp 550.000 / malam',
    price_range_en: 'IDR 250,000 – 550,000 / night',
    facilities: ['Kamar Full AC', 'WiFi Kencang', 'Sarapan Pagi', 'Kamar Mandi Dalam', 'Antar-Jemput Pelabuhan'],
    facilities_en: ['Full AC Rooms', 'High-Speed WiFi', 'Breakfast Included', 'Private Bathroom', 'Harbor Transfer'],
    contact_number: '6285241002233',
    hours: 'Resepsionis 24 Jam',
    is_featured: false
  },
  {
    id: 10,
    category_id: 5,
    category_slug: 'penginapan-hotel',
    title_id: 'Homestay Apung & Cottage Ekowisata Mbuang-Mbuang',
    title_en: 'Mbuang-Mbuang Eco Overwater Homestay',
    description_id: 'Pondok kayu estetik di atas perairan jernih Kepulauan Bokan dengan akses langsung menuju Danau Ubur-Ubur dan keramahan keluarga lokal.',
    description_en: 'Charming wooden stilt cottages over turquoise Bokan Islands waters with direct boat access to the Stingless Jellyfish Lake and warm local hospitality.',
    location: 'Desa Ekowisata Mbuang-Mbuang, Kec. Bokan Kepulauan',
    location_en: 'Mbuang-Mbuang Eco Village, Bokan Islands',
    image_url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900',
    gallery: ['https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200'],
    price_range: 'Rp 200.000 – Rp 650.000 / malam',
    price_range_en: 'IDR 200,000 – 650,000 / night',
    facilities: ['Teras Menghadap Laut', 'Makan Pagi & Malam Khas Pesisir', 'Sewa Perahu & Snorkel', 'Pemandu Desa Wisata'],
    facilities_en: ['Oceanfront Terrace', 'Coastal Home-Cooked Meals', 'Boat & Snorkel Rental', 'Village Eco Guide'],
    contact_number: '6282292928800',
    hours: 'Check-in 13:00 • Check-out 11:00 WITA',
    is_featured: false
  }
];

const DEFAULT_HARBOR_CONTACTS = [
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

const DEFAULT_SITE_SETTINGS = {
  kadis_name: 'Kepala Dinas Pariwisata & Kebudayaan',
  kadis_role_id: 'Dinas Pariwisata dan Kebudayaan Kabupaten Banggai Laut',
  kadis_role_en: 'Department of Tourism and Culture of Banggai Laut Regency',
  kadis_title_id: 'Menyambut Wisatawan di Surga Bahari Tersembunyi Sulawesi Tengah',
  kadis_title_en: "Welcoming Travelers to Central Sulawesi's Hidden Marine Paradise",
  kadis_quote_id: '"Tabea! Selamat datang di portal resmi Si-PANDU. Kabupaten Banggai Laut dianugerahi potensi pariwisata bahari kelas dunia, keindahan danau ubur-ubur langka, kuliner pesisir otentik, serta keluhuran cagar budaya Kerajaan Banggai yang berusia lima abad. Melalui platform digital Dinas Pariwisata dan Kebudayaan ini, kami berkomitmen menghadirkan panduan destinasi yang ramah, akurat, dan terintegrasi demi kenyamanan kunjungan Anda."',
  kadis_quote_en: '"Tabea! Welcome to the official Si-PANDU portal. Banggai Laut Regency is blessed with world-class marine beauty, rare stingless jellyfish lakes, authentic coastal cuisine, and the five-century heritage of the Kingdom of Banggai. Through this official platform, we are committed to providing accurate, friendly, and integrated tourism information for your memorable visit."',
  kadis_image_url: 'assets/img/kadin.png',
  footer_address: 'Jl. Keraton No. 1, Banggai, Kabupaten Banggai Laut, Sulawesi Tengah',
  footer_email: 'disparbud@banggailautkab.go.id',
  footer_phone: '+62 822-9292-8800',
  footer_info_id: 'Dinas Pariwisata & Kebudayaan Kab. Banggai Laut',
  footer_info_en: 'Department of Tourism & Culture of Banggai Laut'
};

// =========================================================
// 3. APPLICATION STATE & NORMALIZATION HELPERS
// =========================================================
let currentLang = localStorage.getItem('sipandu_lang') || 'id';
let allCategories = [...DEFAULT_CATEGORIES];
let allDestinations = [];
let allHarborContacts = [];
let siteSettings = { ...DEFAULT_SITE_SETTINGS };
let activeHomeCategory = 'all';
let activeCatalogCategory = 'all';
let heroSlideIndex = 0;
let heroSlideTimer = null;

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanPhoneNumber(raw) {
  let num = String(raw || '6282292928800').replace(/[^0-9]/g, '');
  if (num.startsWith('0')) num = '62' + num.slice(1);
  if (!num.startsWith('62')) num = '62' + num;
  return num;
}

function buildWhatsAppUrl(phone, message) {
  const num = cleanPhoneNumber(phone);
  return `https://wa.me/${num}?text=${encodeURIComponent(message || '')}`;
}

function resolveCategoryByInput(item) {
  // Prioritas: category_slug atau category_id
  if (item.category_slug) {
    const found = allCategories.find(c => c.slug === item.category_slug);
    if (found) return found;
  }
  if (item.category_id) {
    const found = allCategories.find(c => Number(c.id) === Number(item.category_id));
    if (found) return found;
  }
  // Fallback dari nama kategori string
  const raw = String(item.nama_kategori || item.category_name || item.category || '').toLowerCase();
  if (raw.includes('kuliner') || raw.includes('makan') || raw.includes('kopi')) return allCategories[3];
  if (raw.includes('penginapan') || raw.includes('hotel') || raw.includes('homestay') || raw.includes('resort')) return allCategories[4];
  if (raw.includes('budaya') || raw.includes('sejarah') || raw.includes('keraton') || raw.includes('makam')) return allCategories[2];
  if (raw.includes('danau') || raw.includes('alam') || raw.includes('air terjun') || raw.includes('geowisata') || raw.includes('ubur')) return allCategories[1];
  return allCategories[0];
}

function normalizeDestination(raw, fallbackIdx = 0) {
  const cat = resolveCategoryByInput(raw);
  const img = (raw.image_url || raw.gambar || 'assets/img/hero-banggai-1.jpg').replace(/^\.\.\//, '');
  let facilitiesArr = [];
  if (Array.isArray(raw.facilities)) {
    facilitiesArr = raw.facilities;
  } else if (Array.isArray(raw.fasilitas)) {
    facilitiesArr = raw.fasilitas;
  } else if (typeof raw.facilities === 'string' && raw.facilities.trim()) {
    facilitiesArr = raw.facilities.split(',').map(s => s.trim()).filter(Boolean);
  }
  if (facilitiesArr.length === 0) {
    facilitiesArr = ['Area Wisata Resmi', 'Informasi Lokal'];
  }

  return {
    id: raw.id ?? (fallbackIdx + 1),
    category_id: cat.id,
    category_slug: cat.slug,
    category_name_id: cat.name_id,
    category_name_en: cat.name_en,
    title_id: raw.title_id || raw.nama_tempat || 'Destinasi Banggai Laut',
    title_en: raw.title_en || raw.nama_tempat_en || raw.title_id || raw.nama_tempat || 'Banggai Laut Destination',
    description_id: raw.description_id || raw.deskripsi_id || raw.deskripsi || '',
    description_en: raw.description_en || raw.deskripsi_en || raw.description_id || raw.deskripsi_id || raw.deskripsi || '',
    location: raw.location || raw.lokasi || 'Kabupaten Banggai Laut',
    location_en: raw.location_en || raw.lokasi_en || raw.location || raw.lokasi || 'Banggai Laut Regency',
    image_url: img,
    gallery: Array.isArray(raw.gallery) && raw.gallery.length > 0
      ? raw.gallery.map(g => String(g).replace(/^\.\.\//, ''))
      : (Array.isArray(raw.galeri) && raw.galeri.length > 0 ? raw.galeri.map(g => String(g).replace(/^\.\.\//, '')) : [img]),
    price_range: raw.price_range || raw.htm || raw.tiket || 'Gratis / Informasi di Lokasi',
    price_range_en: raw.price_range_en || raw.htm_en || raw.price_range || raw.htm || 'Free / On-site Info',
    facilities: facilitiesArr,
    facilities_en: Array.isArray(raw.facilities_en) && raw.facilities_en.length > 0
      ? raw.facilities_en
      : (Array.isArray(raw.fasilitas_en) && raw.fasilitas_en.length > 0 ? raw.fasilitas_en : facilitiesArr),
    contact_number: raw.contact_number || raw.kontak_wa || '6282292928800',
    google_maps_url: raw.google_maps_url || raw.maps_url || raw.gmaps_url || '',
    hours: raw.hours || raw.jam || raw.jam_buka || '07:00 - 18:00 WITA',
    is_featured: Boolean(raw.is_featured)
  };
}

function getDestinationMapsUrl(item) {
  if (item && item.google_maps_url && /^https?:\/\//i.test(String(item.google_maps_url).trim())) {
    return String(item.google_maps_url).trim();
  }
  const q = `${item?.title_id || 'Banggai Laut'} ${item?.location || ''} Banggai Laut`.trim();
  return `https://maps.google.com/?q=${encodeURIComponent(q)}`;
}

function getDestinationDetailUrl(itemId) {
  const base = window.location.origin && window.location.origin !== 'null'
    ? `${window.location.origin}${window.location.pathname.replace(/[^/]*$/, '')}`
    : '';
  return `${base}detail.html?id=${encodeURIComponent(itemId)}`;
}

function getDestinationShareWaUrl(item) {
  const isEn = currentLang === 'en';
  const title = isEn ? item.title_en : item.title_id;
  const loc = isEn ? item.location_en : item.location;
  const url = getDestinationDetailUrl(item.id);
  const text = isEn
    ? `Check out ${title} (${loc}) in Banggai Laut on Si-PANDU: ${url}`
    : `Rekomendasi wisata Banggai Laut dari Si-PANDU: ${title} (${loc}) — lihat info lengkapnya di sini: ${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

window.copyDestinationLink = function (destId, titleText) {
  const url = getDestinationDetailUrl(destId);
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
  if (navigator.share) {
    navigator.share({ title: `${titleText} | Si-PANDU Banggai Laut`, url }).catch(() => {
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => showToast(t.copiedToast));
    });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => showToast(t.copiedToast));
  } else {
    showToast(url);
  }
};

function renderDestinationSkeletons(gridId, count = 6) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const card = `
    <div class="bento-skeleton-card" aria-hidden="true">
      <div class="skel-media"></div>
      <div class="skel-line lg"></div>
      <div class="skel-line sm"></div>
      <div class="skel-line md"></div>
      <div class="skel-footer">
        <div class="skel-pill"></div>
        <div class="skel-pill short"></div>
      </div>
    </div>
  `;
  grid.innerHTML = Array.from({ length: count }, () => card).join('');
}

async function fetchJsonWithTimeout(url, timeoutMs = 2200) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function loadInitialLocalState() {
  // 1. Destinations from Admin localStorage or Curated Default
  try {
    const savedDest = localStorage.getItem('sipandu_admin_destinations');
    if (savedDest) {
      const parsed = JSON.parse(savedDest);
      if (Array.isArray(parsed) && parsed.length > 0) {
        allDestinations = parsed.map((d, i) => normalizeDestination(d, i));
      }
    }
  } catch (e) { }
  if (allDestinations.length === 0) {
    allDestinations = DEFAULT_DESTINATIONS.map((d, i) => normalizeDestination(d, i));
  }

  // 2. Harbor Contacts from Admin localStorage or Default
  try {
    const savedHarbor = localStorage.getItem('sipandu_admin_harbor_contacts');
    if (savedHarbor) {
      const parsed = JSON.parse(savedHarbor);
      if (Array.isArray(parsed) && parsed.length > 0) {
        allHarborContacts = parsed;
      }
    }
  } catch (e) { }
  if (allHarborContacts.length === 0) {
    allHarborContacts = [...DEFAULT_HARBOR_CONTACTS];
  }

  // 3. Site Settings from Admin localStorage or Default
  try {
    const savedSettings = localStorage.getItem('sipandu_site_settings');
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      if (parsed && typeof parsed === 'object') {
        siteSettings = { ...DEFAULT_SITE_SETTINGS, ...parsed };
      }
    }
  } catch (e) { }
}

// =========================================================
// 4. TOAST & REVEAL ANIMATION & NAVIGATION
// =========================================================
function showToast(message, duration = 3000) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

function initMobileNav() {
  const toggleBtn = document.getElementById('navToggle');
  const navDrawer = document.getElementById('navDrawer');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const backdrop = document.getElementById('navBackdrop');

  function openDrawer() {
    if (!navDrawer) return;
    navDrawer.classList.add('open');
    navDrawer.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('show');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (!navDrawer) return;
    navDrawer.classList.remove('open');
    navDrawer.setAttribute('aria-hidden', 'true');
    if (backdrop) backdrop.classList.remove('show');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }

  if (toggleBtn) toggleBtn.addEventListener('click', () => (navDrawer?.classList.contains('open') ? closeDrawer() : openDrawer()));
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.querySelectorAll('.drawer-link').forEach(link => link.addEventListener('click', closeDrawer));
}

function initScrollEffects() {
  const header = document.getElementById('mainHeader');
  const isDetailPage = Boolean(document.getElementById('destTitle'));

  function handleScroll() {
    if (!header) return;
    if (isDetailPage || window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  window.observeReveals = function () {
    const items = document.querySelectorAll('.reveal-item:not(.revealed)');
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('revealed'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(el => io.observe(el));
  };
  window.observeReveals();
}

function initSecretAdminAccess() {
  const trigger = document.getElementById('secretAdminTrigger');
  if (!trigger) return;
  let clicks = 0;
  let timer = null;
  trigger.addEventListener('click', () => {
    clicks++;
    clearTimeout(timer);
    if (clicks >= 3) {
      clicks = 0;
      window.location.href = 'admin/login.html';
    } else {
      timer = setTimeout(() => { clicks = 0; }, 1200);
    }
  });
}

// =========================================================
// 5. BAHASA (ID | EN) & PENGATURAN SITUS (GET /api/settings)
// =========================================================
function applySiteSettingsToDOM() {
  const isEn = currentLang === 'en';
  const kadisPhoto = document.getElementById('kadisPhotoImg');
  const kadisName = document.getElementById('kadisNameEl');
  const kadisRole = document.getElementById('kadisRoleEl');
  const kadisTitle = document.getElementById('kadisTitleEl');
  const kadisQuote = document.getElementById('kadisQuoteEl');

  if (kadisPhoto && siteSettings.kadis_image_url) {
    kadisPhoto.src = siteSettings.kadis_image_url.replace(/^\.\.\//, '');
  }
  if (kadisName && siteSettings.kadis_name) kadisName.textContent = siteSettings.kadis_name;
  if (kadisRole) kadisRole.textContent = isEn ? (siteSettings.kadis_role_en || siteSettings.kadis_role_id) : siteSettings.kadis_role_id;
  if (kadisTitle) kadisTitle.textContent = isEn ? (siteSettings.kadis_title_en || siteSettings.kadis_title_id) : siteSettings.kadis_title_id;
  if (kadisQuote) kadisQuote.textContent = isEn ? (siteSettings.kadis_quote_en || siteSettings.kadis_quote_id) : siteSettings.kadis_quote_id;

  const fAddr = document.getElementById('footerAddressText');
  const fEmail = document.getElementById('footerEmailText');
  const fPhone = document.getElementById('footerPhoneText');
  const fInfo = document.getElementById('footerOfficeInfoText');

  if (fAddr && siteSettings.footer_address) fAddr.textContent = siteSettings.footer_address;
  if (fEmail && siteSettings.footer_email) fEmail.textContent = siteSettings.footer_email;
  if (fPhone && siteSettings.footer_phone) fPhone.textContent = siteSettings.footer_phone;
  if (fInfo) fInfo.textContent = isEn ? (siteSettings.footer_info_en || siteSettings.footer_info_id) : siteSettings.footer_info_id;
}

function setLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id';
  localStorage.setItem('sipandu_lang', currentLang);
  document.documentElement.lang = currentLang;

  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (t[key]) el.placeholder = t[key];
  });

  document.querySelectorAll('.lang-badge').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
  });

  applySiteSettingsToDOM();
  renderHeroSlider();
  if (document.getElementById('homeDestinasiGrid')) renderHomeDestinasiCards();
  if (document.getElementById('hgCardsTrack')) renderHeroGalleryCards();
  if (document.getElementById('destinasiGrid')) filterCatalogDestinations();
  renderHarborContacts();
  if (document.getElementById('destTitle')) renderDetailPage();
  refreshChatbotWelcome();
}

function initLanguage() {
  document.querySelectorAll('.lang-badge').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang && lang !== currentLang) {
        setLanguage(lang);
        showToast(lang === 'en' ? 'Language switched to English' : 'Bahasa dialihkan ke Bahasa Indonesia');
      }
    });
  });
  setLanguage(currentLang);
}

// =========================================================
// 6. HERO SLIDER (DESTINASI UNGGULAN / FEATURED)
// =========================================================
function getHeroSlides() {
  const featured = allDestinations.filter(d => d.is_featured);
  const source = featured.length > 0 ? featured.slice(0, 5) : allDestinations.slice(0, 3);
  const isEn = currentLang === 'en';

  return source.map((d, i) => ({
    id: d.id,
    title: i === 0
      ? (isEn ? 'Explore the Wonders of Banggai Laut' : 'Jelajahi Pesona Banggai Laut')
      : (isEn ? d.title_en : d.title_id),
    subtitle: isEn ? d.description_en : d.description_id,
    bgImage: i === 0 ? 'assets/img/hero-banggai-cliff.jpg' : (d.image_url || 'assets/img/hero-banggai-1.jpg'),
    ctaText: isEn ? 'Explore Destinations ➔' : 'Jelajahi Destinasi ➔',
    ctaLink: i === 0 ? 'destinasi.html' : `detail.html?id=${d.id}`
  }));
}

function renderHeroSlider() {
  const heroVideo = document.getElementById('heroBgVideo');
  if (heroVideo) {
    // Mode Hero Video: update teks dwibahasa tanpa mengganggu pemutaran video
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
    const titleEl = document.getElementById('heroVideoTitle');
    const subEl = document.getElementById('heroVideoSub');
    if (titleEl && t.heroVideoTitle) titleEl.textContent = t.heroVideoTitle;
    if (subEl && t.heroVideoSub) subEl.textContent = t.heroVideoSub;

    // Pastikan atribut autoplay mobile-safe aktif & fallback mulus ke poster bila file belum tersedia
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.playsInline = true;
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('muted', '');

    if (!heroVideo.dataset.bound) {
      heroVideo.dataset.bound = '1';
      const markReady = () => heroVideo.classList.add('is-ready');
      heroVideo.addEventListener('loadeddata', markReady);
      heroVideo.addEventListener('canplay', markReady);
      heroVideo.addEventListener('playing', markReady);
      heroVideo.addEventListener('error', () => {
        heroVideo.classList.remove('is-ready');
      });

      if (heroVideo.readyState >= 2) {
        markReady();
      }

      // Hormati preferensi reduced motion: tetap tampilkan poster statis
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        const playPromise = heroVideo.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(markReady).catch(() => { });
        }
      } else {
        heroVideo.pause();
      }
    }
    return;
  }

  const viewport = document.getElementById('heroSlidesViewport');
  const dotsWrap = document.getElementById('heroSliderDots');
  const counterEl = document.getElementById('heroSlideCounter');
  if (!viewport) return;

  const slides = getHeroSlides();
  if (slides.length === 0) return;
  if (heroSlideIndex >= slides.length) heroSlideIndex = 0;

  viewport.innerHTML = slides.map((s, idx) => `
    <div class="hero-slide-item ${idx === heroSlideIndex ? 'active' : ''}" data-slide-index="${idx}">
      <div class="hero-slide-bg" style="background-image: url('${escapeHtml(s.bgImage)}');"></div>
      <div class="hero-slide-overlay"></div>
      <div class="hero-slide-inner">
        <div class="hero-slide-content">
          <h1 class="hero-clean-title">${escapeHtml(s.title)}</h1>
          <p class="hero-clean-sub">${escapeHtml(s.subtitle)}</p>
          <div class="hero-clean-action">
            <a href="${escapeHtml(s.ctaLink)}" class="hero-clean-btn">
              <span>${escapeHtml(s.ctaText)}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  if (dotsWrap) {
    dotsWrap.innerHTML = slides.map((_, idx) => `
      <button type="button" class="hero-dot ${idx === heroSlideIndex ? 'active' : ''}" data-index="${idx}" aria-label="Slide ${idx + 1}"></button>
    `).join('');
    dotsWrap.querySelectorAll('.hero-dot').forEach(dot => {
      dot.addEventListener('click', () => goToHeroSlide(Number(dot.dataset.index)));
    });
  }

  if (counterEl) {
    const curr = String(heroSlideIndex + 1).padStart(2, '0');
    const tot = String(slides.length).padStart(2, '0');
    counterEl.innerHTML = `<span class="counter-curr">${curr}</span> <span class="counter-sep">/</span> <span class="counter-total">${tot}</span>`;
  }
}

function goToHeroSlide(index) {
  const slides = document.querySelectorAll('#heroSlidesViewport .hero-slide-item');
  const dots = document.querySelectorAll('#heroSliderDots .hero-dot');
  if (slides.length === 0) return;

  heroSlideIndex = (index + slides.length) % slides.length;
  slides.forEach((el, i) => el.classList.toggle('active', i === heroSlideIndex));
  dots.forEach((d, i) => d.classList.toggle('active', i === heroSlideIndex));

  const counterEl = document.getElementById('heroSlideCounter');
  if (counterEl) {
    const curr = String(heroSlideIndex + 1).padStart(2, '0');
    const tot = String(slides.length).padStart(2, '0');
    counterEl.innerHTML = `<span class="counter-curr">${curr}</span> <span class="counter-sep">/</span> <span class="counter-total">${tot}</span>`;
  }
  restartHeroAutoplay();
}

function restartHeroAutoplay() {
  clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    const slides = document.querySelectorAll('#heroSlidesViewport .hero-slide-item');
    if (slides.length > 1) goToHeroSlide(heroSlideIndex + 1);
  }, 8500);
}

function initHeroControls() {
  const prev = document.getElementById('heroPrevBtn');
  const next = document.getElementById('heroNextBtn');
  if (prev) prev.addEventListener('click', () => goToHeroSlide(heroSlideIndex - 1));
  if (next) next.addEventListener('click', () => goToHeroSlide(heroSlideIndex + 1));
  renderHeroSlider();
  restartHeroAutoplay();
}

// =========================================================
// 7. RENDER KARTU DESTINASI (5 KATEGORI RESMI)
// =========================================================
function getCategoryBadgeClass(slug) {
  if (slug === 'danau-wisata-alam') return 'badge-alam';
  if (slug === 'budaya-sejarah') return 'badge-sejarah';
  if (slug === 'kuliner') return 'badge-kuliner';
  if (slug === 'penginapan-hotel') return 'badge-penginapan';
  return 'badge-bahari';
}

function createDestinationCardHtml(item, index = 0) {
  const isEn = currentLang === 'en';
  const title = isEn ? item.title_en : item.title_id;
  const desc = isEn ? item.description_en : item.description_id;
  const catName = isEn ? item.category_name_en : item.category_name_id;
  const price = isEn ? item.price_range_en : item.price_range;
  const location = item.location || (isEn ? 'Banggai Laut Regency' : 'Kab. Banggai Laut');
  const detailText = isEn ? 'Explore ➔' : 'Detail ➔';
  const badgeCls = getCategoryBadgeClass(item.category_slug);

  const staggerMs = (index % 3) * 100;

  return `
    <article class="bento-dest-card reveal-item" style="--stagger-delay: ${staggerMs}ms;" onclick="showQuickDetail('${escapeHtml(item.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showQuickDetail('${escapeHtml(item.id)}');}" role="button" tabindex="0">
      <div class="bento-dest-media">
        <img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(title)}" class="bento-dest-img" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='assets/img/hero-banggai-1.jpg';">
        <span class="bento-dest-badge ${badgeCls}">${escapeHtml(catName)}</span>
      </div>
      <div class="bento-dest-body">
        <h3 class="bento-dest-title">${escapeHtml(title)}</h3>
        <div class="bento-dest-loc">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>${escapeHtml(location)}</span>
        </div>
        <p class="bento-dest-desc">${escapeHtml(desc)}</p>
        <div class="bento-dest-footer">
          <span class="bento-dest-price">${escapeHtml(price)}</span>
          <span class="bento-dest-cta">${detailText}</span>
        </div>
      </div>
    </article>
  `;
}

// Home 5-Category Preview (Grid 3 Kolom Proporsional + Stagger Fade-Up 100ms)
window.filterHomeDestinasi = function (slug, btn) {
  document.querySelectorAll('#homeCategoryFilterBar .ref-cat-filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  activeHomeCategory = slug || 'all';
  renderHomeDestinasiCards();
};

function renderHomeDestinasiCards() {
  const grid = document.getElementById('homeDestinasiGrid');
  if (!grid) return;

  let list = allDestinations;
  if (activeHomeCategory !== 'all') {
    list = allDestinations.filter(d => d.category_slug === activeHomeCategory);
  }

  if (list.length === 0) {
    const emptyTitle = currentLang === 'en' ? 'No destinations found yet' : 'Destinasi belum ditemukan';
    const emptyDesc = currentLang === 'en'
      ? 'No destinations found in this category — try another tab or ask the Si-PANDU Assistant directly!'
      : 'Destinasi belum ditemukan pada kategori ini — coba kategori lain atau tanyakan langsung ke Asisten Si-PANDU!';
    const askLabel = currentLang === 'en' ? 'Ask Si-PANDU Assistant' : 'Tanya Asisten Si-PANDU';
    grid.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-state-icon" aria-hidden="true">🧭</div>
        <h3>${emptyTitle}</h3>
        <p>${emptyDesc}</p>
        <div class="empty-state-actions">
          <button type="button" class="empty-btn-primary" onclick="openTourismChatbot()">${askLabel}</button>
        </div>
      </div>`;
    return;
  }

  const display = list.slice(0, 6);
  grid.innerHTML = display.map((item, idx) => createDestinationCardHtml(item, idx)).join('');
  if (typeof window.observeReveals === 'function') window.observeReveals();
}

window.resetCatalogSearch = function () {
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  activeCatalogCategory = 'all';
  document.querySelectorAll('#filterPillsRow .category-pill').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
  });
  filterCatalogDestinations();
};

// Catalog Page (destinasi.html)
function renderCatalogCards(dataArray) {
  const grid = document.getElementById('destinasiGrid');
  if (!grid) return;

  if (dataArray.length === 0) {
    const rawKeyword = (document.getElementById('searchInput')?.value || '').trim();
    const isEn = currentLang === 'en';
    const emptyTitle = isEn ? 'Destination Not Found' : 'Destinasi belum ditemukan';
    const emptyDesc = isEn
      ? 'No matching destinations found — try another keyword or ask the Si-PANDU Assistant directly!'
      : 'Destinasi belum ditemukan — coba kata kunci lain atau tanyakan langsung ke Asisten Si-PANDU!';
    const askBtn = isEn ? 'Ask Si-PANDU Assistant' : 'Tanya Asisten Si-PANDU';
    const resetBtn = isEn ? 'Reset Search' : 'Reset Pencarian';
    const safeKw = escapeHtml(rawKeyword).replace(/'/g, '&#39;');
    grid.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-state-icon" aria-hidden="true">🔍</div>
        <h3>${emptyTitle}</h3>
        <p>${emptyDesc}</p>
        <div class="empty-state-actions">
          <button type="button" class="empty-btn-primary" onclick="openTourismChatbot('${safeKw}')">${askBtn}</button>
          <button type="button" class="empty-btn-secondary" onclick="resetCatalogSearch()">${resetBtn}</button>
        </div>
      </div>
    `;
  } else {
    grid.innerHTML = dataArray.map((item, idx) => createDestinationCardHtml(item, idx)).join('');
    if (typeof window.observeReveals === 'function') window.observeReveals();
  }

  const countBadge = document.getElementById('destCountBadge');
  if (countBadge) {
    countBadge.textContent = currentLang === 'en'
      ? `${dataArray.length} Destinations Available`
      : `${dataArray.length} Destinasi Tersedia`;
  }
}

function filterCatalogDestinations() {
  const keyword = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();

  const filtered = allDestinations.filter(item => {
    const catOk = activeCatalogCategory === 'all' || item.category_slug === activeCatalogCategory;
    if (!catOk) return false;
    if (!keyword) return true;

    const hay = [
      item.title_id,
      item.title_en,
      item.description_id,
      item.description_en,
      item.location,
      item.location_en,
      item.category_name_id,
      item.category_name_en,
      item.price_range,
      ...(item.facilities || [])
    ].join(' ').toLowerCase();

    return hay.includes(keyword);
  });

  renderCatalogCards(filtered);
}

function initCatalogPage() {
  const grid = document.getElementById('destinasiGrid');
  if (!grid) return;

  // Baca URL query ?category= dan ?search=
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category') || params.get('kategori');
  const urlSearch = params.get('search');

  if (urlSearch) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = urlSearch;
  }

  if (urlCat) {
    const matched = allCategories.find(c =>
      c.slug === urlCat || c.slug.includes(urlCat.toLowerCase()) || c.name_id.toLowerCase().includes(urlCat.toLowerCase())
    );
    if (matched) {
      activeCatalogCategory = matched.slug;
      document.querySelectorAll('#filterPillsRow .category-pill').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-filter') === activeCatalogCategory);
      });
    }
  }

  document.querySelectorAll('#filterPillsRow .category-pill[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#filterPillsRow .category-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCatalogCategory = btn.getAttribute('data-filter') || 'all';
      filterCatalogDestinations();
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', filterCatalogDestinations);
  }

  filterCatalogDestinations();
}

// =========================================================
// 8. BANNER HORIZONTAL & TAUTAN KONTAK PELABUHAN LUWUK (WHATSAPP)
// =========================================================
function getPrimaryHarborContact() {
  if (!Array.isArray(allHarborContacts) || allHarborContacts.length === 0) {
    return DEFAULT_HARBOR_CONTACTS[0];
  }
  return allHarborContacts.find(h => (h.harbor_name || '').toLowerCase().includes('luwuk')) || allHarborContacts[0];
}

function renderHarborContacts() {
  const primary = getPrimaryHarborContact();
  if (!primary) return;

  const waUrl = buildWhatsAppUrl(primary.whatsapp_number, primary.default_message);

  // 1. Sinkronkan tombol CTA pada Banner Horizontal di Beranda
  const bannerBtn = document.getElementById('btnHarborBannerWa');
  if (bannerBtn) {
    bannerBtn.href = waUrl;
  }

  // 2. Sinkronkan tautan cadangan di Footer (Kolom Kontak Resmi) di semua halaman
  const footerLink = document.getElementById('footerHarborWaLink');
  if (footerLink) {
    footerLink.href = waUrl;
  }
}

// =========================================================
// 9. QUICK DETAIL MODAL & HALAMAN DETAIL (detail.html)
// =========================================================
window.showQuickDetail = function (destId) {
  const item = allDestinations.find(d => String(d.id) === String(destId));
  if (!item) {
    window.location.href = `detail.html?id=${encodeURIComponent(destId)}`;
    return;
  }

  let modal = document.getElementById('quickDetailModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'quick-detail-backdrop';
    modal.id = 'quickDetailModal';
    document.body.appendChild(modal);
  }

  const isEn = currentLang === 'en';
  const title = isEn ? item.title_en : item.title_id;
  const desc = isEn ? item.description_en : item.description_id;
  const loc = isEn ? item.location_en : item.location;
  const cat = isEn ? item.category_name_en : item.category_name_id;
  const price = isEn ? item.price_range_en : item.price_range;
  const facs = isEn ? item.facilities_en : item.facilities;
  const photos = item.gallery && item.gallery.length > 0 ? item.gallery : [item.image_url];
  const waMsg = isEn
    ? `Hello, I found ${title} on the Si-PANDU Banggai Laut portal and would like more information.`
    : `Halo, saya melihat informasi ${title} di portal Si-PANDU Banggai Laut dan ingin menanyakan informasi lebih lanjut.`;
  const waUrl = buildWhatsAppUrl(item.contact_number, waMsg);
  const gmapsUrl = getDestinationMapsUrl(item);
  const shareWaUrl = getDestinationShareWaUrl(item);

  const lblPrice = isEn ? 'Price Range / Admission' : 'Kisaran Harga / HTM';
  const lblHours = isEn ? 'Operating Hours' : 'Jam Operasional';
  const lblFac = isEn ? 'Facilities' : 'Fasilitas Tersedia';
  const lblMaps = isEn ? '📍 Open in Maps' : '📍 Buka di Maps';
  const lblCopy = isEn ? '🔗 Share / Copy Link' : '🔗 Salin Link';
  const lblShareWa = isEn ? '💬 Share to WA' : '💬 Kirim ke WA';
  const lblFull = isEn ? 'Full Details ➔' : 'Halaman Detail ➔';
  const safeTitleJs = escapeHtml(title).replace(/'/g, '&#39;');

  modal.innerHTML = `
    <div class="quick-detail-modal" role="dialog" aria-labelledby="quickDetailTitle" onclick="event.stopPropagation()">
      <div class="quick-detail-header">
        <img id="quickDetailImg" src="${escapeHtml(photos[0])}" alt="${escapeHtml(title)}" class="quick-detail-hero-img" decoding="async" onerror="this.onerror=null; this.src='assets/img/hero-banggai-1.jpg';">
        <div class="quick-detail-header-overlay">
          <span class="wisata-cat-badge" style="align-self: flex-start; margin-bottom: 8px;">${escapeHtml(cat)}</span>
          <h2 id="quickDetailTitle" style="color: #ffffff; font-size: 1.55rem; font-weight: 800; margin-bottom: 4px;">${escapeHtml(title)}</h2>
          <span style="color: #bae6fd; font-size: 0.88rem; font-weight: 600;">📍 ${escapeHtml(loc)}</span>
        </div>
        <button type="button" class="quick-detail-close" onclick="closeQuickDetail()" aria-label="Tutup">✕</button>
      </div>

      <div class="quick-detail-body">
        ${photos.length > 1 ? `
          <div class="quick-gallery-strip" style="margin-bottom: 14px;">
            ${photos.map((p, idx) => `
              <img src="${escapeHtml(p)}" class="quick-thumb ${idx === 0 ? 'active' : ''}" alt="${escapeHtml(title)}" loading="lazy" decoding="async" onclick="switchQuickImg('${escapeHtml(p)}', this)">
            `).join('')}
          </div>
        ` : ''}

        <p style="font-size: 0.94rem; line-height: 1.68; color: #334155; margin-bottom: 16px;">${escapeHtml(desc)}</p>

        <div class="quick-meta-grid">
          <div class="quick-meta-box">
            <span class="quick-meta-label">${lblPrice}</span>
            <strong>${escapeHtml(price)}</strong>
          </div>
          <div class="quick-meta-box">
            <span class="quick-meta-label">${lblHours}</span>
            <strong>${escapeHtml(item.hours)}</strong>
          </div>
        </div>

        <div style="margin-top: 14px;">
          <span class="quick-meta-label" style="display:block; margin-bottom:8px;">${lblFac}</span>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${facs.map(f => `<span class="quick-facility-pill">✓ ${escapeHtml(f)}</span>`).join('')}
          </div>
        </div>

        <div class="quick-detail-actions">
          <a href="${escapeHtml(gmapsUrl)}" target="_blank" rel="noopener noreferrer" class="quick-btn-secondary">${lblMaps}</a>
          <button type="button" class="quick-btn-secondary" onclick="copyDestinationLink('${escapeHtml(item.id)}', '${safeTitleJs}')">${lblCopy}</button>
          <a href="${escapeHtml(shareWaUrl)}" target="_blank" rel="noopener noreferrer" class="quick-btn-wa">${lblShareWa}</a>
          <a href="detail.html?id=${encodeURIComponent(item.id)}" class="quick-btn-primary">${lblFull}</a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  modal.onclick = closeQuickDetail;
};

window.closeQuickDetail = function () {
  const modal = document.getElementById('quickDetailModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
};

window.switchQuickImg = function (src, el) {
  const hero = document.getElementById('quickDetailImg');
  if (hero) hero.src = src;
  document.querySelectorAll('.quick-thumb').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
};

window.changeDetailHeroImg = function (src, el) {
  const hero = document.getElementById('destHeroImg');
  if (hero) hero.src = src;
  document.querySelectorAll('.gallery-thumb-item').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
};

function renderDetailPage(overrideItem = null) {
  const titleEl = document.getElementById('destTitle');
  if (!titleEl) return;

  const params = new URLSearchParams(window.location.search);
  const rawId = params.get('id');

  const item = overrideItem
    || allDestinations.find(d => String(d.id) === String(rawId))
    || allDestinations[0];
  if (!item) return;

  const isEn = currentLang === 'en';
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
  const title = isEn ? item.title_en : item.title_id;
  const desc = isEn ? item.description_en : item.description_id;
  const loc = isEn ? item.location_en : item.location;
  const cat = isEn ? item.category_name_en : item.category_name_id;
  const price = isEn ? item.price_range_en : item.price_range;
  const facs = isEn ? item.facilities_en : item.facilities;
  const photos = item.gallery && item.gallery.length > 0 ? item.gallery : [item.image_url];

  document.title = `${title} | Si-PANDU Banggai Laut`;
  const bc = document.getElementById('breadcrumbCurrent');
  if (bc) bc.textContent = title;
  titleEl.textContent = title;

  const catEl = document.getElementById('destCategory');
  if (catEl) catEl.textContent = cat;
  const locEl = document.getElementById('destLocation');
  if (locEl) locEl.textContent = `📍 ${loc}`;
  const descEl = document.getElementById('destDesc');
  if (descEl) descEl.textContent = desc;

  const heroImg = document.getElementById('destHeroImg');
  if (heroImg) {
    heroImg.src = photos[0];
    heroImg.alt = title;
  }

  const gallery = document.getElementById('destGalleryContainer');
  if (gallery) {
    gallery.innerHTML = photos.map((p, i) => `
      <div class="gallery-thumb-item ${i === 0 ? 'active' : ''}" onclick="changeDetailHeroImg('${escapeHtml(p)}', this)">
        <img src="${escapeHtml(p)}" alt="${escapeHtml(title)} ${i + 1}" loading="lazy">
      </div>
    `).join('');
  }

  const facList = document.getElementById('destFasilitasList');
  if (facList) {
    facList.innerHTML = facs.map(f => `<span class="detail-facility-badge">✓ ${escapeHtml(f)}</span>`).join('');
  }

  const infoCat = document.getElementById('destInfoCat');
  if (infoCat) infoCat.textContent = cat;
  const infoLoc = document.getElementById('destInfoLoc');
  if (infoLoc) infoLoc.textContent = loc;
  const infoTicket = document.getElementById('destInfoTicket');
  if (infoTicket) infoTicket.textContent = price;
  const infoHours = document.getElementById('destInfoHours');
  if (infoHours) infoHours.textContent = item.hours;

  const waBtn = document.getElementById('btnWhatsappPengurus');
  if (waBtn) {
    const waMsg = isEn
      ? `Hello, I would like information about ${title} from the Si-PANDU Banggai Laut portal.`
      : `Halo, saya ingin menanyakan informasi mengenai ${title} yang tercantum di portal Si-PANDU Banggai Laut.`;
    waBtn.href = buildWhatsAppUrl(item.contact_number, waMsg);
  }

  const mapsBtn = document.getElementById('btnGmapsExternal');
  if (mapsBtn) {
    mapsBtn.href = getDestinationMapsUrl(item);
  }

  const shareWaBtn = document.getElementById('btnShareWa');
  if (shareWaBtn) {
    shareWaBtn.href = getDestinationShareWaUrl(item);
  }

  const shareBtn = document.getElementById('btnShareDest');
  if (shareBtn) {
    shareBtn.onclick = () => copyDestinationLink(item.id, title);
  }

  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) {
    const others = allDestinations.filter(d => String(d.id) !== String(item.id)).slice(0, 3);
    relatedGrid.innerHTML = others.map((other, idx) => createDestinationCardHtml(other, idx)).join('');
    if (typeof window.observeReveals === 'function') window.observeReveals();
  }
}

// =========================================================
// 10. FLOATING CHATBOT ASISTEN WISATA (POST /api/chat + SMART Q&A FALLBACK)
// =========================================================
let lastMentionedDest = null;
let chatUserCallName = 'Kak';
const chatConversationHistory = [];

function appendChatMessage(role, htmlContent) {
  const container = document.getElementById('chatbotMessages');
  if (!container) return;
  const div = document.createElement('div');
  div.className = `chatbot-msg ${role === 'user' ? 'chatbot-msg-user' : 'chatbot-msg-bot'}`;
  div.innerHTML = `<div class="chatbot-bubble">${htmlContent}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function refreshChatbotWelcome() {
  const container = document.getElementById('chatbotMessages');
  if (!container) return;
  if (container.children.length <= 1) {
    container.innerHTML = '';
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
    appendChatMessage('bot', t.chatbotWelcome);
  }
}

function renderDestMiniCard(d, isEn) {
  const title = isEn ? d.title_en : d.title_id;
  const loc = isEn ? d.location_en : d.location;
  const price = isEn ? d.price_range_en : d.price_range;
  const waUrl = buildWhatsAppUrl(
    d.contact_number,
    isEn
      ? `Hello, I would like to ask about ${title} from the Si-PANDU portal.`
      : `Halo, saya ingin menanyakan informasi mengenai ${title} dari portal Si-PANDU.`
  );
  return `<div class="chatbot-dest-card">
    <strong>${escapeHtml(title)}</strong>
    <span>📍 ${escapeHtml(loc)} • 🎟️ ${escapeHtml(price)}</span>
    <div style="display:flex;gap:10px;align-items:center;margin-top:4px;flex-wrap:wrap;">
      <a href="detail.html?id=${encodeURIComponent(d.id)}" class="chatbot-detail-link">${isEn ? 'View Details ➔' : 'Lihat Detail ➔'}</a>
      <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="chatbot-wa-link" style="margin-top:0;">💬 WhatsApp</a>
    </div>
  </div>`;
}

function findMatchingDestination(queryLower) {
  const stopWords = new Set([
    'apa', 'itu', 'yang', 'yg', 'dan', 'atau', 'dari', 'untuk', 'dengan', 'ada', 'bisa', 'mau',
    'harga', 'tiket', 'masuk', 'masuknya', 'berapa', 'berap', 'aya', 'biaya', 'tarif', 'htm',
    'lokasi', 'lokasinya', 'dimana', 'mana', 'alamat', 'jam', 'buka', 'tutup', 'operasional',
    'fasilitas', 'kontak', 'nomor', 'hubungi', 'wisata', 'tempat', 'banggai', 'laut', 'balut',
    'pantai', 'pulau', 'danau', 'air', 'terjun', 'kuliner', 'makan', 'hotel', 'penginapan',
    'dekat', 'deket', 'terdekat', 'sekitar', 'rekomendasi', 'bagus', 'keren', 'enak', 'murah',
    'pusat', 'kota', 'pesisir', 'sentra', 'kerajaan', 'pelabuhan',
    'the', 'what', 'where', 'how', 'much', 'ticket', 'price', 'entry', 'fee', 'hours', 'open',
    'in', 'at', 'of', 'is', 'are', 'beach', 'island', 'lake', 'hotel', 'stay', 'near', 'close', 'best', 'good'
  ]);

  const tokens = queryLower
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 3 && !stopWords.has(w));

  let best = null;
  let bestScore = 0;

  allDestinations.forEach(d => {
    const titleStr = `${d.title_id} ${d.title_en}`.toLowerCase();
    const fullStr = `${titleStr} ${d.location} ${d.location_en} ${d.description_id} ${d.description_en}`.toLowerCase();
    let score = 0;

    // Bonus besar jika nama tempat spesifik disebut langsung
    if (queryLower.includes('pasir timbul') || queryLower.includes('lambangan') || queryLower.includes('pauno')) {
      if (titleStr.includes('pasir timbul') || titleStr.includes('lambangan')) score += 12;
    }
    if (queryLower.includes('ubur') || queryLower.includes('mbuang')) {
      if (titleStr.includes('ubur') || titleStr.includes('mbuang')) score += 12;
    }
    if (queryLower.includes('keraton') && titleStr.includes('keraton')) score += 12;
    if (queryLower.includes('bontolan') && titleStr.includes('bontolan')) score += 12;
    if (queryLower.includes('bandang') && titleStr.includes('bandang')) score += 12;
    if (queryLower.includes('matube') && titleStr.includes('matube')) score += 12;
    if (queryLower.includes('sinole') && titleStr.includes('sinole')) score += 10;
    if (queryLower.includes('makam') && titleStr.includes('makam')) score += 12;
    if (queryLower.includes('kopi') && titleStr.includes('kopi')) score += 10;

    tokens.forEach(tok => {
      if (titleStr.includes(tok)) score += 4;
      else if (fullStr.includes(tok)) score += 1;
    });

    if (score > bestScore) {
      bestScore = score;
      best = d;
    }
  });

  return bestScore >= 6 ? best : null;
}

function buildLocalChatbotReply(query) {
  const q = query.toLowerCase().trim();
  const isEn = currentLang === 'en';
  const callName = escapeHtml(chatUserCallName);

  // 0. Permintaan Panggilan / Nama Pengguna
  const nameMatch = query.match(/(?:panggil(?:\s+aku|\s+saya|\s+gue|\s+beta)?|call me|nama(?:ku|\s+saya)?\s*(?:adalah)?)\s+([a-zA-Z0-9\s]{2,20})/i);
  if (nameMatch && nameMatch[1]) {
    let rawName = nameMatch[1].replace(/\b(ga|gak|nggak|tidak|dong|ya|yah|please|pls|boleh|bisa)\b.*$/i, '').replace(/[?!.,]+$/g, '').trim();
    if (rawName.length >= 2) {
      chatUserCallName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
      return isEn
        ? `Of course, <strong>${escapeHtml(chatUserCallName)}</strong>! Tabea, ${escapeHtml(chatUserCallName)}. What would you like to know about Banggai Laut?`
        : `Baik, <strong>${escapeHtml(chatUserCallName)}</strong>! Tabea, ${escapeHtml(chatUserCallName)}. Ada informasi wisata Banggai Laut yang bisa saya bantu hari ini?`;
    }
  }

  // 0B. Sapaan & Terima Kasih (Ramah, Sopan, Sentuhan Ringan "Tabea")
  if (/^(halo|hai|hello|hi|tabea|selamat pagi|selamat siang|selamat sore|selamat malam|permisi|p|assalamualaikum|apa kabar)\b/.test(q) && q.split(/\s+/).length <= 5) {
    return isEn
      ? `Tabea, ${callName}! Welcome to Si-PANDU Banggai Laut. Feel free to ask about destinations, ticket prices, local culinary, hotels, or official harbor WhatsApp contacts.`
      : `Tabea, ${callName}! Selamat datang di portal Si-PANDU Banggai Laut. Silakan tanyakan informasi destinasi wisata, harga tiket, kuliner khas, penginapan, atau kontak WhatsApp resmi pelabuhan.`;
  }

  if (/(terima kasih|makasih|makasi|makase|thank|thanks|thx)/.test(q)) {
    return isEn
      ? `You're welcome, ${callName}. Wishing you a pleasant visit to Banggai Laut.`
      : `Sama-sama, ${callName}. Semoga informasi ini membantu perjalanan Anda di Kabupaten Banggai Laut.`;
  }

  // Deteksi niat pertanyaan spesifik (harga/lokasi/jam/fasilitas/kontak/foto)
  const asksPrice = /(harga|tiket|htm|biaya|tarif|bayar|gratis|berapa|berap|brp|price|cost|fee|entry|ticket)/.test(q);
  const asksLocation = /(dimana|di mana|dmn|lokasi|alamat|letak|kecamatan|desa|where|location|address)/.test(q);
  const asksHours = /(jam buka|jam berapa|operasional|tutup|kapan buka|hours|open|opening)/.test(q);
  const asksFacilities = /(fasilitas|ada apa aja|ada apa saja|kelengkapan|parkir|toilet|wifi|ac|facilit)/.test(q);
  const asksContact = /(kontak|nomor|wa|whatsapp|hubungi|telepon|tlp|phone|contact)/.test(q);
  const asksPhoto = /(foto|fotonya|gambar|gambarnya|galeri|pic|photo|picture|image)/.test(q);
  const hasSpecificIntent = asksPrice || asksLocation || asksHours || asksFacilities || asksContact || asksPhoto;

  // 1. Pertanyaan spesifik tentang suatu destinasi (langsung disebut atau lanjutan)
  let targetDest = findMatchingDestination(q);
  if (!targetDest && hasSpecificIntent && lastMentionedDest && !/(kapal|pelabuhan|feri|speedboat|hotel|penginapan|kuliner)/.test(q)) {
    targetDest = lastMentionedDest;
  }

  if (targetDest) {
    lastMentionedDest = targetDest;
    const title = isEn ? targetDest.title_en : targetDest.title_id;
    const desc = isEn ? targetDest.description_en : targetDest.description_id;
    const loc = isEn ? targetDest.location_en : targetDest.location;
    const price = isEn ? targetDest.price_range_en : targetDest.price_range;
    const facs = (isEn ? targetDest.facilities_en : targetDest.facilities).join(', ');
    const answers = [];

    if (asksPrice) {
      answers.push(isEn
        ? `The admission/price range for <strong>${escapeHtml(title)}</strong> is <strong>${escapeHtml(price)}</strong>.`
        : `Kisaran harga / tiket masuk <strong>${escapeHtml(title)}</strong> adalah <strong>${escapeHtml(price)}</strong>.`);
    }
    if (asksLocation) {
      answers.push(isEn
        ? `It is located at <strong>${escapeHtml(loc)}</strong>.`
        : `Lokasi <strong>${escapeHtml(title)}</strong> berada di <strong>${escapeHtml(loc)}</strong>.`);
    }
    if (asksHours) {
      answers.push(isEn
        ? `Operating hours are <strong>${escapeHtml(targetDest.hours)}</strong>.`
        : `Jam operasionalnya pukul <strong>${escapeHtml(targetDest.hours)}</strong>.`);
    }
    if (asksFacilities) {
      answers.push(isEn
        ? `Available facilities: <strong>${escapeHtml(facs)}</strong>.`
        : `Fasilitas yang tersedia: <strong>${escapeHtml(facs)}</strong>.`);
    }
    if (asksPhoto) {
      const photos = (targetDest.gallery && targetDest.gallery.length > 0 ? targetDest.gallery : [targetDest.image_url]).slice(0, 2);
      const imgsHtml = photos.map(src =>
        `<img src="${escapeHtml(src)}" alt="${escapeHtml(title)}" onclick="showQuickDetail('${escapeHtml(targetDest.id)}')" style="width:100%;max-height:150px;object-fit:cover;border-radius:10px;margin-top:8px;cursor:pointer;border:1px solid #cbd5e1;" onerror="this.onerror=null;this.src='assets/img/hero-banggai-1.jpg';">`
      ).join('');
      answers.push((isEn
        ? `Here is a photo preview of <strong>${escapeHtml(title)}</strong> (click to view details):`
        : `Berikut foto <strong>${escapeHtml(title)}</strong> (klik foto untuk melihat detail lengkap):`) + imgsHtml);
    }
    if (asksContact) {
      answers.push(isEn
        ? `You can reach the local contact directly via the WhatsApp button below.`
        : `Anda dapat menghubungi pengelola lokasi langsung melalui tombol WhatsApp di bawah ini.`);
    }

    if (answers.length === 0) {
      answers.push(isEn
        ? `<strong>${escapeHtml(title)}</strong> (${escapeHtml(loc)}): ${escapeHtml(desc)} Price range: <strong>${escapeHtml(price)}</strong> • Hours: <strong>${escapeHtml(targetDest.hours)}</strong>.`
        : `<strong>${escapeHtml(title)}</strong> (${escapeHtml(loc)}): ${escapeHtml(desc)} Kisaran biaya: <strong>${escapeHtml(price)}</strong> • Jam operasional: <strong>${escapeHtml(targetDest.hours)}</strong>.`);
    }

    return answers.join('<br><br>') + renderDestMiniCard(targetDest, isEn);
  }

  // 1B. Pertanyaan Kedekatan Lokasi ("pantai dekat penginapan", "hotel dekat pelabuhan", "kuliner dekat hotel", dll.)
  const asksNear = /(dekat|deket|terdekat|sekitar|di sekitar|near|close to|around|nearby)/.test(q);
  if (asksNear) {
    const mentionsBeach = /(pantai|bahari|pulau|snorkeling|beach|marine)/.test(q);
    const mentionsStay = /(penginapan|hotel|homestay|menginap|cottage|stay)/.test(q);
    const mentionsHarbor = /(pelabuhan|dermaga|kota|pusat kota|harbor|port|downtown)/.test(q);
    const mentionsFood = /(kuliner|makan|makanan|resto|warung|kopi|food|eat)/.test(q);

    if (mentionsBeach && mentionsStay) {
      const bontolan = allDestinations.find(d => d.title_id.toLowerCase().includes('bontolan')) || allDestinations.find(d => d.category_slug === 'wisata-bahari-pantai');
      const stay = allDestinations.find(d => d.category_slug === 'penginapan-hotel');
      const cards = [bontolan, stay].filter(Boolean);
      if (bontolan) lastMentionedDest = bontolan;
      return (isEn
        ? `If you are staying in <strong>downtown Banggai</strong>, the closest easily accessible beach by land (~15–20 minutes) is <strong>Bontolan Beach (Bone Baru)</strong>. If you want beachfront lodging right by the water, you can also look at coastal homestays in the Bokan Islands area:`
        : `Jika Anda menginap di kawasan <strong>penginapan/hotel pusat Kota Banggai</strong>, pantai yang paling dekat dan mudah dijangkau jalur darat (±15–20 menit) adalah <strong>Pantai Bontolan (Bone Baru)</strong>. Sedangkan jika ingin penginapan yang langsung di tepi pantai/pesisir, tersedia homestay pesisir di kawasan Kepulauan Bokan. Berikut rekomendasinya:`)
        + cards.map(d => renderDestMiniCard(d, isEn)).join('');
    }

    if (mentionsStay && mentionsHarbor) {
      const hotels = allDestinations.filter(d => d.category_slug === 'penginapan-hotel');
      if (hotels[0]) lastMentionedDest = hotels[0];
      return (isEn
        ? `For stays closest to <strong>Banggai Harbor</strong> (~5 minutes away), downtown Banggai hotels are the most practical option:`
        : `Untuk penginapan yang paling dekat dari <strong>Pelabuhan Banggai</strong> (±5 menit perjalanan), pilihan paling praktis adalah hotel di kawasan pusat Kota Banggai berikut:`)
        + hotels.slice(0, 2).map(d => renderDestMiniCard(d, isEn)).join('');
    }

    if (mentionsFood && (mentionsStay || mentionsHarbor)) {
      const foods = allDestinations.filter(d => d.category_slug === 'kuliner');
      if (foods[0]) lastMentionedDest = foods[0];
      return (isEn
        ? `Near downtown Banggai hotels and the harbor (~5 minutes), you can easily visit coastal dining and coffee spots in Lompio / downtown Banggai:`
        : `Di sekitar hotel pusat kota dan Pelabuhan Banggai (±5 menit), Anda bisa langsung mampir ke sentra kuliner pesisir di Kelurahan Lompio untuk menikmati Sinole dan ikan bakar segar:`)
        + foods.slice(0, 2).map(d => renderDestMiniCard(d, isEn)).join('');
    }

    if (mentionsHarbor) {
      const nearTown = allDestinations.filter(d =>
        d.location.toLowerCase().includes('banggai') && !d.location.toLowerCase().includes('bokan')
      ).slice(0, 3);
      if (nearTown[0]) lastMentionedDest = nearTown[0];
      return (isEn
        ? `Closest attractions from <strong>Banggai Harbor &amp; downtown</strong> without needing a long island hop include the Banggai Royal Palace, coastal culinary spots, and Bontolan Beach:`
        : `Destinasi yang paling dekat dari <strong>Pelabuhan &amp; pusat Kota Banggai</strong> (bisa ditempuh jalur darat tanpa menyeberang pulau jauh) antara lain Keraton Banggai, Sentra Kuliner Pesisir, dan Pantai Bontolan:`)
        + nearTown.map(d => renderDestMiniCard(d, isEn)).join('');
    }
  }

  // 2. Pertanyaan Kapal, Jadwal, Pemesanan Tiket, Pelabuhan, Cara Menuju Banggai Laut
  if (/(kapal|pelabuhan|jadwal|feri|ferry|speedboat|rute|akses|berangkat|luwuk|bandara|pesawat|cara ke|transport|harbor|boat|schedule|loket)/.test(q)) {
    const primary = getPrimaryHarborContact();
    const waUrl = buildWhatsAppUrl(primary.whatsapp_number, primary.default_message);
    const route = isEn ? (primary.route_info_en || primary.route_info_id) : primary.route_info_id;
    const contactCardHtml = `<div class="chatbot-wa-card">
      <strong>${escapeHtml(primary.harbor_name)}</strong>
      <span>${escapeHtml(route)} • 🕒 ${escapeHtml(primary.service_hours || '07:00 – 17:00 WITA')}</span>
      <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="chatbot-wa-link">💬 ${isEn ? 'Ask Boat Schedule via WhatsApp' : 'Tanya Jadwal & Tiket via WhatsApp'}</a>
    </div>`;

    const asksBooking = /(pesan|pemesanan|beli|booking|book|web|website|apk|aplikasi|app|online|loket|counter|ferizy)/.test(q);
    const asksDuration = /(berapa jam|lama|durasi|waktu tempuh|how long|duration)/.test(q);
    const asksFare = /(harga|tarif|ongkos|biaya|tiket|berapa|fare|price|cost)/.test(q);

    if (asksBooking) {
      return isEn
        ? `For <strong>express / local boats (Luwuk ⇄ Banggai Laut)</strong>, tickets are generally purchased <strong>directly at the Luwuk Harbor ticket counter</strong> on the day of departure (there is no dedicated online booking app yet, though you can confirm seat availability first via WhatsApp). For <strong>ASDP Ro-Ro ferries</strong>, you can check official ASDP / Ferizy availability or buy directly at the ferry counter.<br><br>You can confirm today's ticket &amp; boat availability directly with Luwuk Harbor staff below:${contactCardHtml}`
        : `Untuk <strong>kapal cepat / kapal rakyat rute Luwuk ⇄ Banggai Laut</strong>, pembelian tiket saat ini umumnya dilakukan <strong>langsung di loket Pelabuhan Luwuk</strong> sebelum keberangkatan (belum ada aplikasi pemesanan online khusus, namun Anda bisa konfirmasi ketersediaan kursi dulu lewat WhatsApp petugas). Sementara untuk <strong>Kapal Feri ASDP (Ro-Ro)</strong>, Anda bisa mengecek layanan resmi ASDP atau membeli langsung di loket pelabuhan feri.<br><br>Silakan hubungi kontak resmi Pelabuhan Luwuk berikut untuk memastikan jadwal &amp; ketersediaan tiket hari ini:${contactCardHtml}`;
    }

    if (asksDuration) {
      return isEn
        ? `By <strong>express boat</strong> from Luwuk Harbor to Banggai Harbor, the sea crossing takes around <strong>2.5 – 3 hours</strong> depending on sea conditions, while the <strong>ASDP Ro-Ro ferry</strong> typically takes longer (around 6 – 8 hours). Please verify today's departure window via WhatsApp below:${contactCardHtml}`
        : `Perjalanan laut dari <strong>Pelabuhan Luwuk ke Pelabuhan Banggai</strong> memakan waktu sekitar <strong>2,5 – 3 jam</strong> menggunakan kapal cepat (menyesuaikan kondisi cuaca), atau sekitar <strong>6 – 8 jam</strong> menggunakan kapal feri/kayu. Untuk jam keberangkatan hari ini, silakan konfirmasi langsung via WhatsApp berikut:${contactCardHtml}`;
    }

    if (asksFare) {
      return isEn
        ? `Boat ticket fares from Luwuk Harbor to Banggai Laut vary by vessel type (express boat vs. regular/ferry) and class, and may adjust operationally. For exact today's fares and departure schedules, please ask the official Luwuk Harbor desk directly via WhatsApp:${contactCardHtml}`
        : `Tarif tiket kapal dari <strong>Pelabuhan Luwuk menuju Banggai Laut</strong> bervariasi tergantung jenis kapal (kapal cepat, kapal kayu/rakyat, atau feri ASDP) serta kelas penumpang. Untuk tarif pasti dan jam berangkat hari ini, silakan tanyakan langsung ke petugas resmi Pelabuhan Luwuk melalui WhatsApp berikut:${contactCardHtml}`;
    }

    return isEn
      ? `Sea crossings to Banggai Laut operate via <strong>Luwuk Harbor</strong> (accessible from Luwuk Airport / LUW). Because boat schedules adjust daily to weather and operations, please check the latest departure times directly via WhatsApp below:${contactCardHtml}`
      : `Perjalanan laut menuju Banggai Laut dilayani melalui <strong>Pelabuhan Luwuk</strong> (dapat diakses dari Bandara Luwuk / LUW). Karena jadwal kapal menyesuaikan kondisi cuaca dan operasional harian, silakan hubungi kontak resmi berikut untuk jadwal terbaru:${contactCardHtml}`;
  }

  // 3. Pertanyaan Cuaca, Musim Ombak & Waktu Terbaik Berkunjung
  if (/(cuaca|ombak|gelombang|musim|bulan terbaik|kapan waktu|aman tidak|weather|best time|wave|season)/.test(q)) {
    return isEn
      ? `<strong>Best Time to Visit:</strong> Calmest sea conditions and best visibility are generally in <strong>March – May</strong> and <strong>September – November</strong>. During July–August and December–January, waves can be stronger, so morning crossings and checking with harbor staff via WhatsApp are advised.`
      : `<strong>Waktu Terbaik Berkunjung:</strong> Kondisi laut paling tenang dan air paling jernih umumnya pada bulan <strong>Maret – Mei</strong> serta <strong>September – November</strong>. Pada bulan Juli–Agustus dan Desember–Januari angin laut kadang lebih kencang, sehingga disarankan menyeberang pagi hari dan konfirmasi dulu ke petugas pelabuhan via WhatsApp.`;
  }

  // 4. Pertanyaan Ubur-ubur menyengat / keamanan anak / balita
  if (/(sengat|menyengat|bahaya|aman untuk anak|balita|sting|safe|jellyfish)/.test(q)) {
    const lake = allDestinations.find(d => d.category_slug === 'danau-wisata-alam');
    if (lake) lastMentionedDest = lake;
    return (isEn
      ? `<strong>Stingless &amp; Calm:</strong> The golden jellyfish at Mbuang-Mbuang Lake do not sting, and the lake water is calm because it is sheltered by karst hills. Please avoid using chemical sunscreen/lotion when swimming to help preserve the ecosystem.`
      : `Ubur-ubur emas di Danau Mbuang-Mbuang <strong>tidak menyengat</strong>, dan air danaunya tenang karena terlindung perbukitan karst. Sebagai panduan ekowisata, mohon <strong>tidak menggunakan sunscreen/lotion kimia</strong> saat berenang agar kelestarian ubur-ubur tetap terjaga.`) + (lake ? renderDestMiniCard(lake, isEn) : '');
  }

  // 5. Fakta unik / Banggai Cardinalfish / zona waktu
  if (/\b(cardinalfish|ikan|endemik|fakta|unik|wita|tentang banggai)\b/.test(q)) {
    return isEn
      ? `<strong>About Banggai Laut:</strong><br>• 94% marine area with 200+ islands.<br>• World's sole native habitat of the endemic <strong>Banggai Cardinalfish</strong> (<em>Pterapogon kauderni</em>).<br>• Home to stingless jellyfish lakes and the 16th-century <strong>Kingdom of Banggai</strong>.<br>• Located in the <strong>WITA (UTC+8)</strong> time zone.`
      : `<strong>Ringkasan Kabupaten Banggai Laut:</strong><br>• 94% wilayahnya berupa perairan dengan lebih dari <strong>200+ gugusan pulau</strong>.<br>• Satu-satunya habitat asli di dunia bagi ikan hias endemik <strong>Banggai Cardinalfish</strong> (<em>Pterapogon kauderni</em>).<br>• Memiliki Danau Ubur-Ubur tanpa sengat dan cagar budaya <strong>Kerajaan Banggai</strong> sejak abad ke-16.<br>• Berada di zona waktu <strong>WITA (UTC+8)</strong>.`;
  }

  // 5B. Rekomendasi Berdasarkan Waktu (Malam / Pagi / Sore)
  if (/\b(malam|malem|nongkrong|hangout|ngopi|night|evening|dinner)\b/.test(q)) {
    const nightSpots = allDestinations.filter(d => d.category_slug === 'kuliner');
    if (nightSpots.length > 0) lastMentionedDest = nightSpots[0];
    const introNight = isEn
      ? `For the evening in Banggai Laut, visitors usually enjoy coastal dining (grilled skipjack tuna and local Sinole) or coffee along downtown Banggai until 22:00 WITA:`
      : `Untuk malam hari di Banggai Laut, pilihan terbaik adalah wisata kuliner pesisir (ikan cakalang bakar dan Sinole hangat) atau bersantai di warung kopi pusat kota yang buka hingga 22:00 WITA:`;
    return introNight + nightSpots.slice(0, 2).map(d => renderDestMiniCard(d, isEn)).join('');
  }

  if (/\b(pagi|sunrise|subuh|morning)\b/.test(q)) {
    const morningSpots = allDestinations.filter(d => d.category_slug === 'wisata-bahari-pantai' || d.category_slug === 'danau-wisata-alam').slice(0, 2);
    if (morningSpots.length > 0) lastMentionedDest = morningSpots[0];
    const introMorning = isEn
      ? `Mornings (07:00 – 10:00 WITA) are ideal for beach and lake visits when waters are calmest:`
      : `Pagi hari (07:00 – 10:00 WITA) adalah waktu ideal untuk wisata bahari dan danau karena perairan masih tenang dan jernih:`;
    return introMorning + morningSpots.map(d => renderDestMiniCard(d, isEn)).join('');
  }

  if (/\b(sore|sunset|senja|afternoon)\b/.test(q)) {
    const afternoonSpots = allDestinations.filter(d => d.category_slug === 'wisata-bahari-pantai' || d.category_slug === 'budaya-sejarah').slice(0, 2);
    if (afternoonSpots.length > 0) lastMentionedDest = afternoonSpots[0];
    const introAfternoon = isEn
      ? `Afternoons are well-suited for beach views or visiting Banggai Kingdom heritage sites:`
      : `Sore hari cocok untuk bersantai di pantai atau mengunjungi situs sejarah Keraton Banggai:`;
    return introAfternoon + afternoonSpots.map(d => renderDestMiniCard(d, isEn)).join('');
  }

  // 5C. Rekomendasi Populer / Hits / Ide Kunjungan
  if (/(hits|hist|populer|unggulan|terbaik|terkenal|wajib|enaknya kemana|kemana ya|main kemana|jalan-jalan|itinerary|1 hari|2 hari|3 hari|popular|best|top|where to go)/.test(q)) {
    const featured = allDestinations.filter(d => d.is_featured);
    const picks = (featured.length >= 2 ? featured : allDestinations).slice(0, 3);
    if (picks.length > 0) lastMentionedDest = picks[0];
    const introTop = isEn
      ? `Here are the most popular featured destinations in Banggai Laut right now:`
      : `Berikut destinasi unggulan yang paling populer dikunjungi wisatawan di Banggai Laut:`;
    return introTop + picks.map(d => renderDestMiniCard(d, isEn)).join('');
  }

  // 6. Pertanyaan Kategori (5 Kategori Resmi)
  let matched = [];
  let intro = '';
  if (/\b(kuliner|makan|makanan|oleh-oleh|sinole|onyop|ikan|kopi|resto|warung|food|eat|culinary)\b/.test(q)) {
    matched = allDestinations.filter(d => d.category_slug === 'kuliner');
    intro = isEn
      ? `Local culinary specialties in Banggai Laut include <strong>Sinole</strong>, <strong>Onyop</strong>, and fresh grilled skipjack tuna. Recommended spots:`
      : `Kuliner khas Banggai Laut meliputi <strong>Sinole</strong> (sagu sangrai kelapa), <strong>Onyop</strong>, pisang goroho sambal roa, dan ikan cakalang bakar segar. Berikut rekomendasinya:`;
  } else if (/\b(hotel|penginapan|homestay|menginap|tidur|cottage|resort|stay|room)\b/.test(q)) {
    matched = allDestinations.filter(d => d.category_slug === 'penginapan-hotel');
    intro = isEn
      ? `Here are recommended hotels and homestays in Banggai Laut with nightly rates:`
      : `Berikut rekomendasi hotel dan homestay di Banggai Laut beserta kisaran tarif per malamnya:`;
  } else if (/\b(budaya|sejarah|keraton|makam|raja|adat|malabot|culture|history|palace)\b/.test(q)) {
    matched = allDestinations.filter(d => d.category_slug === 'budaya-sejarah');
    intro = isEn
      ? `Here are cultural and historical heritage sites in Banggai Laut:`
      : `Berikut situs budaya dan sejarah Kerajaan Banggai yang dapat dikunjungi:`;
  } else if (/\b(danau|ubur|air terjun|alam|matube|mbuang|lake|waterfall|nature)\b/.test(q)) {
    matched = allDestinations.filter(d => d.category_slug === 'danau-wisata-alam');
    intro = isEn
      ? `Here are recommended lake and nature destinations in Banggai Laut:`
      : `Berikut rekomendasi wisata danau dan alam di Kabupaten Banggai Laut:`;
  } else if (/\b(bahari|pantai|pulau|snorkeling|diving|pasir|karang|beach|island|marine|rekomendasi|wisata)\b/.test(q)) {
    matched = allDestinations.filter(d => d.category_slug === 'wisata-bahari-pantai');
    intro = isEn
      ? `Here are recommended marine and beach destinations in Banggai Laut:`
      : `Berikut rekomendasi wisata bahari dan pantai di Kabupaten Banggai Laut:`;
  }

  if (matched.length > 0) {
    lastMentionedDest = matched[0];
    return intro + matched.slice(0, 3).map(d => renderDestMiniCard(d, isEn)).join('');
  }

  // 7. Pertanyaan umum tentang kisaran biaya
  if (asksPrice) {
    return isEn
      ? `General price overview in Banggai Laut:<br>• <strong>Attractions:</strong> Free – IDR 20,000 / person<br>• <strong>Local Culinary:</strong> IDR 15,000 – 65,000 / serving<br>• <strong>Hotels &amp; Homestays:</strong> IDR 200,000 – 650,000 / night<br>Mention a specific place if you'd like exact pricing.`
      : `Gambaran kisaran biaya di Banggai Laut:<br>• <strong>Tiket Wisata / Pantai / Danau:</strong> Gratis – Rp 20.000 / orang<br>• <strong>Kuliner Khas:</strong> Rp 15.000 – Rp 65.000 / porsi<br>• <strong>Hotel &amp; Homestay:</strong> Rp 200.000 – Rp 650.000 / malam<br>Sebutkan nama tempat tertentu jika ingin informasi tarif spesifiknya.`;
  }

  // 8. Pesan di luar konteks pariwisata Banggai Laut (tetap sopan & fokus ke ruang lingkup portal)
  return isEn
    ? `Sorry ${callName}, I focus specifically on <strong>Banggai Laut tourism information</strong> (destinations, ticket prices, culinary, hotels, weather, and harbor WhatsApp contacts). Please ask me anything related to visiting Banggai Laut.`
    : `Maaf ${callName}, saya khusus membantu informasi seputar <strong>pariwisata Kabupaten Banggai Laut</strong> (destinasi wisata, harga tiket, foto, kuliner khas, penginapan, cuaca, serta kontak WhatsApp pelabuhan). Silakan tanyakan hal terkait kunjungan ke Banggai Laut ya.`;
}

async function handleChatbotSubmit(messageText) {
  const text = (messageText || '').trim();
  if (!text) return;

  appendChatMessage('user', escapeHtml(text));
  chatConversationHistory.push({ role: 'user', content: text });

  const container = document.getElementById('chatbotMessages');
  const typingEl = document.createElement('div');
  typingEl.className = 'chatbot-msg chatbot-msg-bot chatbot-typing';
  typingEl.innerHTML = `<div class="chatbot-bubble">${currentLang === 'en' ? 'Typing...' : 'Sedang mengetik...'}</div>`;
  if (container) {
    container.appendChild(typingEl);
    container.scrollTop = container.scrollHeight;
  }

  let replyHtml = '';
  const primaryHarbor = getPrimaryHarborContact();
  const primaryHarborWaUrl = buildWhatsAppUrl(primaryHarbor.whatsapp_number, primaryHarbor.default_message);
  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: text,
        lang: currentLang,
        persona: 'banggai_polite',
        context: {
          harbor_contact: {
            harbor_name: primaryHarbor.harbor_name,
            whatsapp_number: primaryHarbor.whatsapp_number,
            whatsapp_url: primaryHarborWaUrl,
            service_hours: primaryHarbor.service_hours
          }
        },
        history: chatConversationHistory.slice(-6)
      })
    });
    if (res.ok) {
      const data = await res.json();
      const rawReply = data.reply || data.answer || data.data?.reply;
      if (rawReply) {
        replyHtml = escapeHtml(rawReply).replace(/\n/g, '<br>');
      }
    }
  } catch (err) {
    // Fallback lokal cerdas otomatis bila endpoint /api/chat backend (Gemini/Groq/OpenRouter) belum diaktifkan
  }

  if (typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
  if (!replyHtml) {
    replyHtml = buildLocalChatbotReply(text);
  }
  chatConversationHistory.push({ role: 'assistant', content: replyHtml.replace(/<[^>]+>/g, ' ').trim() });
  appendChatMessage('bot', replyHtml);
}

function initTourismChatbot() {
  const toggleBtn = document.getElementById('chatbotToggleBtn');
  const chatWin = document.getElementById('chatbotWindow');
  const closeBtn = document.getElementById('chatbotCloseBtn');
  const form = document.getElementById('chatbotForm');
  const input = document.getElementById('chatbotInput');

  if (!toggleBtn || !chatWin) return;

  function setChatOpen(isOpen) {
    chatWin.classList.toggle('open', isOpen);
    chatWin.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen && input) setTimeout(() => input.focus(), 180);
  }

  window.openTourismChatbot = function (prefillQuery = '') {
    setChatOpen(true);
    const cleaned = String(prefillQuery || '').trim();
    if (cleaned) {
      handleChatbotSubmit(cleaned);
    }
  };

  toggleBtn.addEventListener('click', () => setChatOpen(!chatWin.classList.contains('open')));
  if (closeBtn) closeBtn.addEventListener('click', () => setChatOpen(false));

  document.querySelectorAll('#chatbotQuickChips .chatbot-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-query') || chip.textContent;
      handleChatbotSubmit(q);
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input) return;
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      handleChatbotSubmit(val);
    });
  }

  refreshChatbotWelcome();
}

// =========================================================
// 11. SINKRONISASI KONTRAK REST API REVISI (GRACEFUL FALLBACK)
// =========================================================
async function syncPublicDataFromApi() {
  // Tampilkan skeleton loader halus sambil mengambil data dari PostgreSQL API
  if (document.getElementById('homeDestinasiGrid')) renderDestinationSkeletons('homeDestinasiGrid', 6);
  if (document.getElementById('destinasiGrid')) renderDestinationSkeletons('destinasiGrid', 6);

  // Jalankan request API secara paralel dengan timeout singkat agar responsif di koneksi HP
  const [catJson, destJson, harborJson, settingsJson] = await Promise.all([
    fetchJsonWithTimeout(`${API_BASE}/api/categories`, 2200),
    fetchJsonWithTimeout(`${API_BASE}/api/destinations`, 2400),
    fetchJsonWithTimeout(`${API_BASE}/api/harbor-contacts`, 2200),
    fetchJsonWithTimeout(`${API_BASE}/api/settings`, 2200)
  ]);

  if (catJson) {
    const rows = Array.isArray(catJson) ? catJson : (Array.isArray(catJson.data) ? catJson.data : []);
    if (rows.length > 0) allCategories = rows;
  }

  let fetchedDestinations = false;
  if (destJson) {
    const rows = Array.isArray(destJson) ? destJson : (Array.isArray(destJson.data) ? destJson.data : []);
    if (rows.length > 0) {
      allDestinations = rows.map((d, i) => normalizeDestination(d, i));
      fetchedDestinations = true;
    }
  }

  if (!fetchedDestinations) {
    const jsonOld = await fetchJsonWithTimeout(`${API_BASE}/api/wisata`, 1600);
    if (jsonOld && jsonOld.status === 'success' && Array.isArray(jsonOld.data) && jsonOld.data.length > 0) {
      allDestinations = jsonOld.data.map((d, i) => normalizeDestination(d, i));
    }
  }

  // Detail spesifik via GET /api/destinations/:id jika berada di detail.html
  if (document.getElementById('destTitle')) {
    const rawId = new URLSearchParams(window.location.search).get('id');
    if (rawId) {
      const jsonDet = await fetchJsonWithTimeout(`${API_BASE}/api/destinations/${encodeURIComponent(rawId)}`, 2000);
      const row = jsonDet ? (jsonDet.data || (jsonDet.id ? jsonDet : null)) : null;
      if (row) renderDetailPage(normalizeDestination(row));
    }
  }

  if (harborJson) {
    const rows = Array.isArray(harborJson) ? harborJson : (Array.isArray(harborJson.data) ? harborJson.data : []);
    if (rows.length > 0) allHarborContacts = rows;
  }

  if (settingsJson) {
    const payload = settingsJson.data || settingsJson;
    if (payload && typeof payload === 'object') {
      if (Array.isArray(payload)) {
        payload.forEach(row => {
          if (!row.setting_key) return;
          if (row.setting_key === 'kadis_profile') {
            if (row.value_id) siteSettings.kadis_quote_id = row.value_id;
            if (row.value_en) siteSettings.kadis_quote_en = row.value_en;
            if (row.image_url) siteSettings.kadis_image_url = row.image_url;
          } else {
            if (row.value_id) siteSettings[`${row.setting_key}_id`] = row.value_id;
            if (row.value_en) siteSettings[`${row.setting_key}_en`] = row.value_en;
            if (row.image_url) siteSettings[`${row.setting_key}_image_url`] = row.image_url;
          }
        });
      } else {
        siteSettings = { ...siteSettings, ...payload };
      }
    }
  }

  // Re-render semua komponen publik dengan data terbaru (menggantikan skeleton loader)
  applySiteSettingsToDOM();
  renderHeroSlider();
  if (document.getElementById('homeDestinasiGrid')) renderHomeDestinasiCards();
  if (document.getElementById('hgCardsTrack')) renderHeroGalleryCards();
  if (document.getElementById('destinasiGrid')) filterCatalogDestinations();
  renderHarborContacts();
  if (document.getElementById('destTitle')) renderDetailPage();
}

function initHeroScrollParallax() {
  const heroSection = document.getElementById('heroSection');
  if (!heroSection) return;

  let ticking = false;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function applyHeroParallax() {
    ticking = false;
    if (reducedMotion) {
      heroSection.style.setProperty('--hero-text-y', '0px');
      heroSection.style.setProperty('--hero-text-opacity', '1');
      return;
    }

    const heroH = heroSection.offsetHeight || window.innerHeight || 720;
    const scrollY = Math.max(0, window.scrollY || 0);
    const progress = Math.min(1, scrollY / (heroH * 0.62));
    const isMobile = window.innerWidth < 768;

    // Video Hero tetap tertahan jernih (sticky), hanya teks & tombol perlahan naik dan memudar halus
    const textShift = isMobile ? -(scrollY * 0.14) : -(scrollY * 0.24);
    const textOpacity = Math.max(0, 1 - progress * 1.15);

    heroSection.style.setProperty('--hero-text-y', `${textShift.toFixed(1)}px`);
    heroSection.style.setProperty('--hero-text-opacity', textOpacity.toFixed(3));
  }

  function onScrollOrResize() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(applyHeroParallax);
    }
  }

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  applyHeroParallax();
}

// =========================================================
// 11B. HERO-TO-GALLERY INTERACTIVE REVEAL OVERLAY
// =========================================================
let hgBusy = false;
let hgTimers = [];

function clearHeroGalleryTimers() {
  hgTimers.forEach(t => clearTimeout(t));
  hgTimers = [];
}

function renderHeroGalleryCards() {
  const track = document.getElementById('hgCardsTrack');
  if (!track) return;

  const isEn = currentLang === 'en';
  const featured = allDestinations.filter(d => d.is_featured);
  const rest = allDestinations.filter(d => !d.is_featured);
  const ordered = [...featured, ...rest].slice(0, 4);

  track.innerHTML = ordered.map((item, idx) => {
    const title = isEn ? item.title_en : item.title_id;
    const catName = isEn ? item.category_name_en : item.category_name_id;
    const loc = isEn ? (item.location_en || item.location) : item.location;
    const code = String(idx + 1).padStart(2, '0');
    return `
      <a href="detail.html?id=${encodeURIComponent(item.id)}" class="hg-card" style="--hg-delay: ${idx * 100}ms;" data-idx="${idx}">
        <div class="hg-card-media">
          <img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(title)}" class="hg-card-img" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='assets/img/hero-banggai-cliff.jpg';">
          <div class="hg-card-vignette"></div>
          <span class="hg-card-badge">${escapeHtml(catName)}</span>
          <span class="hg-card-code">${code}</span>
          <div class="hg-card-bottom">
            <span class="hg-card-loc">📍 ${escapeHtml(loc || 'Kab. Banggai Laut')}</span>
            <h3 class="hg-card-title">${escapeHtml(title)}</h3>
          </div>
        </div>
      </a>
    `;
  }).join('');
}

window.openHeroGalleryOverlay = function (event) {
  if (event) event.preventDefault();
  const overlay = document.getElementById('heroGalleryOverlay');
  const heroSection = document.getElementById('heroSection');
  if (!overlay || !heroSection) {
    window.location.href = 'destinasi.html';
    return;
  }
  if (hgBusy || overlay.classList.contains('is-open')) return;

  hgBusy = true;
  clearHeroGalleryTimers();
  renderHeroGalleryCards();

  // 1. Teks judul & tombol Hero bergeser turun sambil memudar
  heroSection.classList.add('hero-gallery-exiting');
  document.body.style.overflow = 'hidden';

  // 2. Background overlay gelap memudar masuk (fade-in 0.4s)
  hgTimers.push(setTimeout(() => {
    overlay.style.display = 'flex';
    overlay.setAttribute('aria-hidden', 'false');
    // Force reflow agar transisi CSS berjalan mulus
    void overlay.offsetWidth;
    overlay.classList.remove('is-closing');
    overlay.classList.add('is-open');

    // 3. Staggered scale-up 4 kartu dari kiri ke kanan (jeda 100ms per kartu)
    hgTimers.push(setTimeout(() => {
      const cards = overlay.querySelectorAll('.hg-card');
      cards.forEach((card, idx) => {
        card.style.transitionDelay = `${idx * 100}ms`;
        card.classList.add('is-in');
      });
      overlay.classList.add('is-ready');

      // Reset delay setelah selesai masuk agar hover tetap instan
      hgTimers.push(setTimeout(() => {
        cards.forEach(c => { c.style.transitionDelay = '0ms'; });
        hgBusy = false;
      }, cards.length * 100 + 480));
    }, 150));
  }, 140));
};

window.closeHeroGalleryOverlay = function () {
  const overlay = document.getElementById('heroGalleryOverlay');
  const heroSection = document.getElementById('heroSection');
  if (!overlay || !heroSection || !overlay.classList.contains('is-open')) return;
  if (hgBusy) return;

  hgBusy = true;
  clearHeroGalleryTimers();

  // 1. Animasi kebalikan: kartu mengecil & memudar berurutan + bar atas & tombol keluar
  const cards = Array.from(overlay.querySelectorAll('.hg-card'));
  const total = cards.length;
  overlay.classList.add('is-closing');
  overlay.classList.remove('is-ready');

  cards.forEach((card, idx) => {
    const revDelay = (total - 1 - idx) * 70;
    card.style.transitionDelay = `${revDelay}ms`;
    card.classList.remove('is-in');
  });

  // 2. Overlay gelap memudar hilang
  hgTimers.push(setTimeout(() => {
    overlay.classList.remove('is-open');

    // 3. Judul & tombol Hero muncul kembali naik ke posisi semula
    hgTimers.push(setTimeout(() => {
      overlay.style.display = 'none';
      overlay.classList.remove('is-closing');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      heroSection.classList.remove('hero-gallery-exiting');
      hgBusy = false;
    }, 360));
  }, total * 70 + 200));
};

function initHeroGalleryOverlay() {
  const overlay = document.getElementById('heroGalleryOverlay');
  const closeBtn = document.getElementById('hgCloseBtn');
  if (!overlay) return;

  renderHeroGalleryCards();

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.closeHeroGalleryOverlay();
    });
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.classList.contains('hg-stage')) {
      window.closeHeroGalleryOverlay();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      window.closeHeroGalleryOverlay();
    }
  });
}

// =========================================================
// 12. BOOTSTRAP INISIALISASI HALAMAN
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  loadInitialLocalState();
  initLanguage();
  initMobileNav();
  initScrollEffects();
  initHeroScrollParallax();
  initHeroGalleryOverlay();
  initSecretAdminAccess();
  initHeroControls();
  initCatalogPage();
  renderHarborContacts();
  if (document.getElementById('destTitle')) renderDetailPage();
  initTourismChatbot();
  syncPublicDataFromApi();
});
