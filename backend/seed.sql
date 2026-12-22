-- 1. Seed Destinations (12 data dari Sp Banggai Laut + 2 contoh Kuliner & Hotel)
INSERT INTO destinations (
    category_id, title_id, title_en, description_id, description_en,
    location, image_url, price_range, facilities, contact_number, is_featured
) VALUES
(
    (SELECT id FROM categories WHERE slug = 'budaya-sejarah'),
    'Keraton Banggai', 'Banggai Royal Palace',
    'Bangunan berkonstruksi kayu khas masa lampau lengkap dengan ruang singgasana raja dan meriam kuno.',
    'A historic wooden palace featuring the royal throne room and ancient cannons.',
    'Kelurahan Lompio, Kecamatan Banggai',
    '/uploads/keraton-banggai.jpg', 'Gratis / Donasi', 'Area parkir, pemandu lokal', NULL, TRUE
),
(
    (SELECT id FROM categories WHERE slug = 'budaya-sejarah'),
    'Banggai Lalongo', 'Banggai Lalongo Heritage Site',
    'Situs cagar budaya dan sejarah bekas pusat pemerintahan Kerajaan Banggai.',
    'A cultural heritage site that formerly served as the administrative center of the Banggai Kingdom.',
    'Desa Dodung',
    '/uploads/banggai-lalongo.jpg', 'Gratis', 'Area terbuka', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'budaya-sejarah'),
    'Makam Raja Banggai', 'Tomb of the King of Banggai',
    'Situs ziarah dan wisata sejarah yang berkaitan erat dengan silsilah kepemimpinan Kerajaan Banggai.',
    'A pilgrimage and historical site closely linked to the royal lineage of the Banggai Kingdom.',
    'Kawasan Lompio',
    '/uploads/makam-raja-banggai.jpg', 'Gratis', 'Area parkir', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'wisata-bahari-pantai'),
    'Pantai Bontolan', 'Bontolan Beach',
    'Suasana pesisir yang tenang, ombak relatif tenang, dan deretan pohon kelapa.',
    'A peaceful coastal atmosphere with calm waves and rows of coconut palms.',
    'Desa Bone Baru, Kecamatan Banggai Utara',
    '/uploads/pantai-bontolan.jpg', 'Rp5.000 - Rp15.000', 'Gazebo, area parkir', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'wisata-bahari-pantai'),
    'Lambangan Pauno', 'Lambangan Pauno Beach',
    'Bentang pasir putih yang luas dan memanjang dengan perairan jernih dan dangkal.',
    'A wide, long stretch of white sand with crystal-clear shallow waters.',
    'Banggai',
    '/uploads/lambangan-pauno.jpg', 'Gratis', 'Area pantai terbuka', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'wisata-bahari-pantai'),
    'Pantai Pasir Putih', 'Pasir Putih Beach',
    'Hamparan pasir putih bersih dengan gradasi air laut biru jernih.',
    'Clean white sands paired with clear turquoise-to-blue sea water.',
    'Desa Pasir Putih, Kecamatan Banggai',
    '/uploads/pantai-pasir-putih.jpg', 'Rp5.000 - Rp15.000', 'Gazebo, warung lokal, parkir', NULL, TRUE
),
(
    (SELECT id FROM categories WHERE slug = 'wisata-bahari-pantai'),
    'Tanjung Gundul', 'Tanjung Gundul Cape',
    'Lanskap perbukitan tanjung yang menjorok langsung ke laut, bagus untuk menikmati senja.',
    'A scenic headland jutting into the sea, ideal for watching the sunset.',
    'Kawasan Pasir Putih',
    '/uploads/tanjung-gundul.jpg', 'Gratis', 'Spot foto senja', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'wisata-bahari-pantai'),
    'Pantai Monosan', 'Monosan Beach',
    'Pesona pantai alami yang tenang dan dikelilingi vegetasi hijau.',
    'A quiet natural beach surrounded by lush green coastal vegetation.',
    'Desa Kendek, Kecamatan Banggai Utara',
    '/uploads/pantai-monosan.jpg', 'Gratis', 'Area pantai alami', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'wisata-bahari-pantai'),
    'Pulau Bandang', 'Bandang Island',
    'Pulau eksotis dengan air laut sangat jernih dan terumbu karang terjaga, cocok untuk snorkeling.',
    'An exotic island with crystal-clear water and well-preserved coral reefs, great for snorkeling.',
    'Monsongan, Kecamatan Banggai Tengah',
    '/uploads/pulau-bandang.jpg', 'Sewa perahu lokal', 'Spot snorkeling, dermaga kecil', NULL, TRUE
),
(
    (SELECT id FROM categories WHERE slug = 'wisata-bahari-pantai'),
    'Mbuang-Mbuang', 'Mbuang-Mbuang Marine Village',
    'Kawasan desa wisata bahari dengan ekowisata bawah laut dan danau ubur-ubur tanpa sengat.',
    'A marine tourism village offering underwater ecotourism and a stingless jellyfish lake.',
    'Kecamatan Bokan Kepulauan',
    '/uploads/mbuang-mbuang.jpg', 'Sewa perahu & paket lokal', 'Homestay, spot snorkeling, danau ubur-ubur', NULL, TRUE
),
(
    (SELECT id FROM categories WHERE slug = 'danau-wisata-alam'),
    'Air Terjun Matube', 'Matube Waterfall',
    'Aliran air terjun jernih dengan kolam alami di tengah pepohonan rindang.',
    'A clear waterfall flowing into a natural pool surrounded by shady trees.',
    'Desa Lampa, Kecamatan Banggai',
    '/uploads/air-terjun-matube.jpg', 'Gratis', 'Kolam alami, jalur trekking', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'danau-wisata-alam'),
    'Danau Paisu Pok', 'Paisu Pok Lake',
    'Danau terkenal dengan air yang sebening kaca.',
    'A famous lake renowned for its glass-clear water.',
    'Luk Panenteng (Banggai Kepulauan)',
    '/uploads/danau-paisu-pok.jpg', 'Rp5.000 - Rp20.000', 'Sewa perahu, gazebo, parkir', NULL, FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'kuliner'),
    'Kuliner Khas Banggai Laut (Contoh)', 'Banggai Laut Local Cuisine (Sample)',
    'Data contoh untuk pengujian filter kategori kuliner (hidangan laut segar dan olahan ubi Banggai).',
    'Sample data for testing the culinary category filter (fresh seafood and local Banggai yam dishes).',
    'Kota Banggai',
    '/uploads/kuliner-contoh.jpg', 'Rp25.000 - Rp75.000', 'Makan di tempat, bungkus', '6281200000001', FALSE
),
(
    (SELECT id FROM categories WHERE slug = 'penginapan-hotel'),
    'Penginapan Banggai Laut (Contoh)', 'Banggai Laut Lodging (Sample)',
    'Data contoh untuk pengujian filter kategori penginapan di pusat Kota Banggai.',
    'Sample data for testing the accommodation category filter in central Banggai.',
    'Kecamatan Banggai',
    '/uploads/hotel-contoh.jpg', 'Rp250.000 - Rp500.000 / malam', 'AC, Wi-Fi, sarapan, parkir', '6281200000002', FALSE
);

-- 2. Seed Harbor Contacts (ganti nomor WA dengan kontak resmi nanti)
INSERT INTO harbor_contacts (
    harbor_name, route_info_id, route_info_en,
    whatsapp_number, default_message, service_hours
) VALUES
(
    'Pelabuhan Banggai (Lompio)',
    'Melayani penyeberangan rute Luwuk – Banggai Laut dan antar-pulau.',
    'Serves ferry and boat routes between Luwuk and Banggai Laut as well as inter-island trips.',
    '6281200000003',
    'Halo Admin Pelabuhan Banggai, saya ingin menanyakan jadwal kapal terbaru menuju Banggai Laut.',
    'Setiap hari, 07.00 - 17.00 WITA'
),
(
    'Pelabuhan Rakyat Luwuk (Akses ke Balut)',
    'Titik keberangkatan utama kapal penumpang dari Luwuk menuju Banggai Laut.',
    'Main passenger boat departure point from Luwuk to Banggai Laut.',
    '6281200000004',
    'Halo petugas pelabuhan, mohon info jadwal keberangkatan kapal dari Luwuk ke Banggai Laut hari ini.',
    'Setiap hari, 08.00 - 16.00 WITA'
);

-- 3. Seed Site Settings (Sambutan Kadis & Info Footer)
INSERT INTO site_settings (setting_key, value_id, value_en, image_url) VALUES
(
    'sambutan_kadis',
    'Selamat datang di Si-PANDU, portal resmi informasi pariwisata Kabupaten Banggai Laut. Mari jelajahi keindahan bahari, budaya kerajaan, dan keramahan masyarakat kami.',
    'Welcome to Si-PANDU, the official tourism information portal of Banggai Laut Regency. Explore our marine beauty, royal heritage, and warm local hospitality.',
    '/uploads/kadis-disparbud.jpg'
),
(
    'footer_address',
    'Dinas Pariwisata dan Kebudayaan Kabupaten Banggai Laut, Sulawesi Tengah',
    'Department of Tourism and Culture of Banggai Laut Regency, Central Sulawesi',
    NULL
),
(
    'footer_phone',
    '6281200000000',
    '6281200000000',
    NULL
),
(
    'footer_email',
    'disparbud@banggailautkab.go.id',
    'disparbud@banggailautkab.go.id',
    NULL
)
ON CONFLICT (setting_key) DO NOTHING;