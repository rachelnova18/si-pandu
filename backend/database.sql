CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name_id VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS destinations (
    id SERIAL PRIMARY KEY,
    category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    title_id VARCHAR(150) NOT NULL,
    title_en VARCHAR(150) NOT NULL,
    description_id TEXT,
    description_en TEXT,
    location VARCHAR(200),
    image_url TEXT,
    price_range VARCHAR(100),
    facilities TEXT,
    contact_number VARCHAR(25),
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS harbor_contacts (
    id SERIAL PRIMARY KEY,
    harbor_name VARCHAR(150) NOT NULL,
    route_info_id TEXT,
    route_info_en TEXT,
    whatsapp_number VARCHAR(25) NOT NULL,
    default_message TEXT,
    service_hours VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS site_settings (
    id SERIAL PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    value_id TEXT,
    value_en TEXT,
    image_url TEXT
);

CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(30) DEFAULT 'admin'
);

INSERT INTO categories (name_id, name_en, slug) VALUES
    ('Wisata Bahari & Pantai', 'Marine & Beach Tourism', 'wisata-bahari-pantai'),
    ('Danau & Wisata Alam', 'Lakes & Nature Tourism', 'danau-wisata-alam'),
    ('Budaya & Sejarah', 'Culture & Heritage', 'budaya-sejarah'),
    ('Kuliner', 'Culinary', 'kuliner'),
    ('Penginapan / Hotel', 'Accommodation / Hotels', 'penginapan-hotel')
ON CONFLICT (slug) DO NOTHING;