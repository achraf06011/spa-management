# ✦ SPA Luxury Manager

> Plateforme complète de gestion de spa — réservation en ligne, tableau de bord admin, vérification email.

---

## 🎯 Aperçu

**SPA Luxury Manager** est une application web full stack permettant aux clients de réserver des soins en ligne et aux administrateurs de gérer entièrement le spa depuis un tableau de bord moderne.

### Stack technologique
| Couche      | Technologies                                     |
|-------------|--------------------------------------------------|
| Frontend    | React 19, Vite, Tailwind CSS, Framer Motion      |
| Backend     | Node.js, Express.js, JWT                         |
| Base de données | MySQL                                        |
| Email       | Nodemailer + Gmail App Password                  |
| Graphiques  | Recharts                                         |
| Icônes      | Lucide React                                     |

---

## 🚀 Installation & Lancement

### Prérequis
- Node.js ≥ 18
- MySQL (WAMP / XAMPP / Railway)
- Compte Gmail avec [App Password](https://myaccount.google.com/apppasswords)

### 1. Cloner le projet
```bash
git clone https://github.com/YOUR_USERNAME/spa-luxury-manager.git
cd spa-luxury-manager
```

### 2. Base de données
```sql
-- Dans phpMyAdmin ou MySQL CLI :
SOURCE database/schema.sql;
SOURCE database/seed.sql;
```

### 3. Backend
```bash
cd backend
cp .env.example .env
# → Remplir .env avec vos identifiants DB et email
npm install
npm run dev
```

### 4. Frontend
```bash
cd frontend
cp .env.example .env   # optionnel, déjà configuré pour localhost
npm install --legacy-peer-deps
npm run dev
```

Ouvrir **http://localhost:5173**

---

## 🔑 Comptes de démonstration

| Rôle   | Email                  | Mot de passe |
|--------|------------------------|--------------|
| Admin  | admin@spaluxury.com    | password     |
| Client | sophie@test.com        | password     |

> ℹ️ Les comptes de démo sont pré-vérifiés dans le seed. Les nouveaux comptes reçoivent un email de vérification.

---

## 📧 Configuration Email (Gmail)

1. Activez la **validation en deux étapes** sur votre compte Google
2. Allez sur [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Créez un mot de passe d'application pour "Mail"
4. Ajoutez dans `backend/.env` :
   ```env
   EMAIL_FROM=votre_email@gmail.com
   EMAIL_PASS=votre_mot_de_passe_app_16_chars
   EMAIL_NAME=SPA Luxury Manager
   ```

---

## 📁 Structure du projet

```
spa-luxury-manager/
├── backend/
│   ├── src/
│   │   ├── config/         → DB connection
│   │   ├── controllers/    → Business logic
│   │   ├── middleware/     → Auth, Upload
│   │   ├── routes/         → API routes
│   │   └── services/       → Email service
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/     → Navbar, Footer, Admin layout, UI
│   │   ├── context/        → AuthContext
│   │   ├── pages/          → Public, Client, Admin pages
│   │   └── utils/          → API client, constants
│   └── index.html
├── database/
│   ├── schema.sql          → Tables MySQL
│   └── seed.sql            → Données de démonstration
└── README.md
```

---

## 🌐 Pages principales

### Partie publique
| Route              | Description                           |
|--------------------|---------------------------------------|
| `/`                | Accueil avec hero animé               |
| `/services`        | Catalogue des soins avec filtres      |
| `/booking`         | Réservation en 4 étapes               |
| `/about`           | À propos & équipe                     |
| `/contact`         | Formulaire + carte                    |
| `/login`           | Connexion                             |
| `/register`        | Inscription avec vérification email   |
| `/verify-email`    | Activation du compte                  |
| `/forgot-password` | Réinitialisation du mot de passe      |

### Espace client
| Route                | Description              |
|----------------------|--------------------------|
| `/client`            | Tableau de bord          |
| `/client/bookings`   | Réservations + avis      |

### Tableau de bord Admin
| Route                   | Description                    |
|-------------------------|--------------------------------|
| `/admin`                | Dashboard avec KPIs            |
| `/admin/reservations`   | Gestion des réservations       |
| `/admin/services`       | CRUD services + images         |
| `/admin/employees`      | CRUD employés + spécialités    |
| `/admin/clients`        | Gestion des clients            |
| `/admin/products`       | CRUD produits + stock          |
| `/admin/stats`          | Statistiques & graphiques      |

---

## 🎨 Design

- **Couleurs** : Or `#D4AF37`, Noir `#111827`, Beige `#F8F5F0`
- **Typographie** : Playfair Display (serif), Inter (sans-serif)
- **Animations** : Framer Motion (apparitions, scroll, hover)
- **Responsive** : Mobile, tablette, desktop

---

## 📡 API Endpoints

```
POST   /api/auth/register
GET    /api/auth/verify-email/:token
POST   /api/auth/resend-verification
POST   /api/auth/login
GET    /api/auth/me
PUT    /api/auth/profile
PUT    /api/auth/password
POST   /api/auth/forgot-password
POST   /api/auth/reset-password

GET    /api/services
POST   /api/services          [admin]
PUT    /api/services/:id      [admin]
DELETE /api/services/:id      [admin]

GET    /api/employees
GET    /api/employees/available-slots
POST   /api/employees         [admin]

GET    /api/reservations      [auth]
POST   /api/reservations      [auth]
PUT    /api/reservations/:id  [auth]
PATCH  /api/reservations/:id/cancel [auth]

GET    /api/reviews
POST   /api/reviews           [auth]

GET    /api/stats/dashboard   [admin]
GET    /api/stats/monthly-reservations [admin]
GET    /api/stats/popular-services     [admin]
GET    /api/stats/top-employees        [admin]
GET    /api/stats/revenue              [admin]

GET    /api/products
POST   /api/products          [admin]

GET    /api/clients           [admin]
PATCH  /api/clients/:id/toggle [admin]
```

---

## 🚢 Déploiement gratuit

| Service  | Rôle       | URL                          |
|----------|------------|------------------------------|
| Vercel   | Frontend   | vercel.com                   |
| Render   | Backend    | render.com                   |
| Railway  | MySQL DB   | railway.app                  |

---

## 📄 Licence

MIT — libre d'utilisation et de modification.

---

*Fait avec ♥ pour l'art du bien-être.*
