-- ============================================================
-- SPA LUXURY MANAGER - Seed Data
-- ============================================================
USE spa_luxury;

-- ============================================================
-- USERS  (password = "password" — bcrypt hash, isVerified=1 for demo accounts)
-- ============================================================
INSERT INTO users (firstName, lastName, email, password, phone, role, isVerified) VALUES
('Admin',  'Spa',     'admin@spaluxury.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+212 6 00 11 22 33', 'admin',  1),
('Sophie', 'Martin',  'sophie@test.com',     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+212 6 11 22 33 44', 'client', 1),
('Lucas',  'Bernard', 'lucas@test.com',      '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+212 6 22 33 44 55', 'client', 1),
('Emma',   'Dupont',  'emma@test.com',       '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+212 6 33 44 55 66', 'client', 1),
('Thomas', 'Leroy',   'thomas@test.com',     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+212 6 44 55 66 77', 'client', 1);

-- ============================================================
-- CATEGORIES
-- ============================================================
INSERT INTO categories (name, description, icon, type) VALUES
('Massages',         'Tous nos soins de massage',              'hand',          'service'),
('Soins du visage',  'Rituels et soins visage',                'sparkles',      'service'),
('Corps & Bien-être','Hammam, gommage et soins corporels',     'flower',        'service'),
('Beauté',           'Manucure, pédicure et soins capillaires','scissors',      'service'),
('Huiles',           'Huiles essentielles et de massage',      'droplet',       'product'),
('Crèmes',           'Crèmes hydratantes et de soin',         'bottle',        'product'),
('Bougies',          'Bougies parfumées et de relaxation',    'candle',        'product'),
('Soins',            'Produits de soins premium',              'star',          'product');

-- ============================================================
-- SERVICES
-- ============================================================
INSERT INTO services (categoryId, name, description, duration, price, emoji) VALUES
(1, 'Massage Relaxant',        'Un voyage sensoriel profond qui libère les tensions musculaires et apaise l''esprit. Techniques douces et enveloppantes pour une détente absolue.',  60,  350, '💆'),
(1, 'Massage Thérapeutique',   'Ciblé et précis, ce massage agit en profondeur sur les zones de tension pour soulager douleurs chroniques et contractures musculaires.',            90,  480, '🌿'),
(1, 'Massage aux Pierres Chaudes','Des pierres volcaniques chauffées glissent sur votre corps, fondant les tensions et rééquilibrant votre énergie vitale.',                       90,  520, '🪨'),
(3, 'Hammam Royal',            'Rituel complet : vapeur purifiante, gommage traditionnel au savon beldi et masque à l''argile. Une renaissance pour votre peau.',                 75,  420, '🧖'),
(2, 'Soin Visage Signature',   'Protocole sur mesure alliant nettoyage en profondeur, exfoliation douce et masques nutritifs pour un teint lumineux et unifié.',                  60,  390, '💎'),
(1, 'Aromathérapie',           'L''alliance de l''huile essentielle et du massage crée une expérience sensorielle unique qui harmonise corps, esprit et émotions.',               60,  400, '🕯'),
(3, 'Gommage Corporel',        'Exfoliation complète aux sucres naturels et huiles précieuses pour une peau veloutée, douce comme la soie. Révèle l''éclat naturel de votre peau.',45, 280, '🧴'),
(4, 'Manucure Luxe',           'Soin complet des mains : bain, exfoliation, soin cuticules, massage et pose de vernis semi-permanent. Vos mains méritent le meilleur.',           60,  220, '💅'),
(4, 'Soins Capillaires',       'Diagnostic capillaire personnalisé suivi d''un soin restructurant, d''un massage crânien revitalisant et d''une finition brillance.',             75,  310, '💇'),
(3, 'Enveloppement aux Algues','Minéraux marins et algues purifiantes enveloppent votre corps pour drainer, reminéraliser et raffermir votre silhouette.',                        60,  450, '🌊');

-- ============================================================
-- EMPLOYEES
-- ============================================================
INSERT INTO employees (firstName, lastName, email, phone, specialty, bio) VALUES
('Amina',   'Benali',   'amina@spaluxury.com',   '+212 6 10 20 30 40', 'Massage & Relaxation',
 'Thérapeute certifiée avec 8 ans d''expérience en massothérapie. Spécialisée en techniques suédoises et orientales.'),
('Yasmine',  'Khalil',   'yasmine@spaluxury.com', '+212 6 10 20 30 41', 'Soins du visage',
 'Esthéticienne diplômée, experte en soins anti-âge et rituels visage de luxe. Passionnée par la cosmétologie.'),
('Karim',    'Mansouri', 'karim@spaluxury.com',   '+212 6 10 20 30 42', 'Massage Thérapeutique',
 'Kinésithérapeute et massothérapeute avec 10 ans d''expertise. Spécialiste des douleurs chroniques et sportives.'),
('Leila',    'Ouardi',   'leila@spaluxury.com',   '+212 6 10 20 30 43', 'Hammam & Rituels',
 'Maître praticienne en rituels hammam traditionnels. Formée au Maroc et en Turquie aux techniques ancestrales.'),
('Nadia',    'Chraibi',  'nadia@spaluxury.com',   '+212 6 10 20 30 44', 'Beauté & Soins',
 'Spécialiste en soins de beauté et bien-être. Experte en manucure de luxe et soins capillaires premium.');

-- ============================================================
-- EMPLOYEE SERVICES
-- ============================================================
INSERT INTO employee_services (employeeId, serviceId) VALUES
(1, 1),(1, 2),(1, 6),
(2, 5),(2, 8),(2, 9),
(3, 1),(3, 2),(3, 3),
(4, 4),(4, 7),(4, 10),
(5, 8),(5, 9),(5, 7);

-- ============================================================
-- EMPLOYEE AVAILABILITY (Mon–Sat: 9h–19h)
-- ============================================================
INSERT INTO employee_availability (employeeId, dayOfWeek, startTime, endTime)
SELECT e.id, d.day, '09:00:00', '19:00:00'
FROM employees e
CROSS JOIN (SELECT 1 AS day UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6) d;

-- ============================================================
-- RESERVATIONS (demo)
-- ============================================================
INSERT INTO reservations (userId, serviceId, employeeId, date, startTime, endTime, status, totalPrice) VALUES
(2, 1, 1, DATE_ADD(CURDATE(), INTERVAL  2 DAY), '10:00:00', '11:00:00', 'confirmed',  350.00),
(3, 4, 4, DATE_ADD(CURDATE(), INTERVAL  3 DAY), '14:00:00', '15:15:00', 'pending',    420.00),
(4, 5, 2, DATE_ADD(CURDATE(), INTERVAL  5 DAY), '11:00:00', '12:00:00', 'confirmed',  390.00),
(2, 2, 3, DATE_ADD(CURDATE(), INTERVAL -5 DAY), '09:00:00', '10:30:00', 'completed',  480.00),
(5, 6, 1, DATE_ADD(CURDATE(), INTERVAL -3 DAY), '15:00:00', '16:00:00', 'completed',  400.00),
(3, 8, 5, DATE_ADD(CURDATE(), INTERVAL -7 DAY), '10:00:00', '11:00:00', 'completed',  220.00),
(4, 3, 3, DATE_ADD(CURDATE(), INTERVAL  7 DAY), '13:00:00', '14:30:00', 'pending',    520.00),
(5, 9, 2, DATE_ADD(CURDATE(), INTERVAL -2 DAY), '16:00:00', '17:15:00', 'cancelled',  310.00),
(2, 7, 4, DATE_ADD(CURDATE(), INTERVAL  1 DAY), '11:00:00', '11:45:00', 'confirmed',  280.00),
(3, 5, 2, DATE_ADD(CURDATE(), INTERVAL -10 DAY),'09:00:00', '10:00:00', 'completed',  390.00);

-- ============================================================
-- PRODUCTS
-- ============================================================
INSERT INTO products (categoryId, name, description, price, stock) VALUES
(5, 'Huile d''Argan Pure',       'Huile d''argan 100% naturelle du Maroc. Hydratation profonde pour visage, corps et cheveux.',              89.00,  45),
(5, 'Huile de Rose Musquée',     'Huile régénérante riche en vitamines. Idéale pour les peaux matures et les cicatrices.',                   75.00,  32),
(5, 'Huile Essentielle Lavande', 'Lavande fine de Provence. Propriétés relaxantes et apaisantes. Idéale en diffusion ou massage.',            45.00,  60),
(6, 'Crème Corps Karité',        'Crème ultra-nourrissante au beurre de karité pur. Texture veloutée pour une hydratation longue durée.',     65.00,  28),
(6, 'Masque Visage à l''Argile', 'Masque purifiant à l''argile blanche du Maroc. Resserre les pores et illumine le teint.',                  55.00,  40),
(6, 'Sérum Anti-Âge Premium',    'Sérum concentré en actifs anti-âge. Réduit rides et ridules. Résultats visibles en 2 semaines.',          120.00,  18),
(7, 'Bougie Santal & Vanille',   'Bougie de luxe en cire de soja. Parfum envoûtant santal et vanille. 50h de combustion.',                   85.00,  35),
(7, 'Bougie Fleur de Lotus',     'Fragrance florale délicate et apaisante. Cire végétale naturelle, mèche en coton. 40h.',                    75.00,  22),
(8, 'Savon Beldi Traditionnel',  'Savon marocain authentique à l''huile d''olive. Purifie et adoucit en profondeur.',                        35.00,  80),
(8, 'Gommage au Sucre de Canne', 'Exfoliant naturel au sucre de canne et huiles essentielles. Révèle un éclat immédiat.',                    55.00,  50);

-- ============================================================
-- REVIEWS
-- ============================================================
INSERT INTO reviews (userId, serviceId, reservationId, rating, comment) VALUES
(2, 1, 4, 5, 'Une expérience absolument divine ! Amina est une thérapeute exceptionnelle. Je me suis senti complètement détendue après cette séance.'),
(5, 6, 5, 5, 'L''aromathérapie m''a transportée dans un autre monde. Les huiles utilisées sont de qualité supérieure. Je reviendrai sans hésiter !'),
(3, 8, 6, 4, 'Très bon soin manucure, travail soigné et professionnel. Nadia est très douce. Le vernis tient parfaitement une semaine après.'),
(3, 5, 10, 5, 'Le soin visage signature est tout simplement magnifique. Ma peau n''a jamais été aussi lumineuse. Yasmine est une experte incomparable.'),
(2, 2, 4, 5, 'Massage thérapeutique extraordinaire avec Karim. Mes douleurs dorsales ont complètement disparu après la séance. Miraculous !'),
(4, 5, 3, 4, 'Excellent soin visage, très relaxant. Personnel attentionné et environnement luxueux. J''apprécie beaucoup l''ambiance du spa.');

-- ============================================================
-- PAYMENTS (for completed reservations)
-- ============================================================
INSERT INTO payments (reservationId, userId, amount, status, method) VALUES
(4, 2, 480.00, 'completed', 'card'),
(5, 5, 400.00, 'completed', 'card'),
(6, 3, 220.00, 'completed', 'cash'),
(10, 3, 390.00, 'completed', 'card');
