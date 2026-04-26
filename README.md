# 🌸 Shagun — Wedding Services Platform

A premium MERN stack wedding catalogue platform with WhatsApp lead generation, admin panel, and smart analytics.

---

## 📁 Project Structure

```
shagun/
├── backend/              # Node.js + Express API
│   ├── config/db.js      # MongoDB connection
│   ├── controllers/      # Route logic
│   ├── middleware/        # Auth, error handler, upload
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── server.js         # Entry point
│   ├── seed.js           # DB seed script
│   └── .env.example
│
└── frontend/             # React.js app
    ├── src/
    │   ├── components/   # Navbar, ItemCard, Modals, FloatingWA
    │   ├── pages/        # Home, Catalogue, ItemDetail, Wishlist, About, Contact
    │   ├── pages/admin/  # Login, Layout, Dashboard, Items, Form, Analytics
    │   ├── utils/        # api.js, store.js (Zustand), whatsapp.js
    │   ├── App.js        # Routes
    │   └── index.css     # Tailwind + global styles
    └── .env.example
```

---

## ⚙️ Setup

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Environment Variables

```bash
# Backend
cp .env.example .env
# Fill in: MONGO_URI, JWT_SECRET, CLOUDINARY_*, ADMIN_USERNAME, ADMIN_PASSWORD

# Frontend
cp .env.example .env
# Fill in: REACT_APP_API_URL, REACT_APP_WA_NUMBER
```

### 3. Seed Database

```bash
cd backend
npm run seed
```

### 4. Run Development

```bash
# Terminal 1 — Backend
cd backend
npm run dev       # Runs on http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm start         # Runs on http://localhost:3000
```

---

## 🔐 Admin Panel

- URL: `http://localhost:3000/admin/login`
- Default credentials (set in `.env`):
  - Username: `admin`
  - Password: `shagun@admin123`

### Admin Features:
- 📊 Dashboard with live KPIs
- 📦 Add / Edit / Delete items
- 🏷 Tag items: Featured, Trending, New Arrival
- 📈 Analytics: views, WA clicks, conversion rates per item & category
- 🖼 Image upload via Cloudinary
- 👁 Toggle item visibility

---

## 🌐 API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | All items (supports `?category=`, `?tag=`, `?sort=`, `?search=`) |
| GET | `/api/items/featured` | Featured items |
| GET | `/api/items/trending` | Trending items |
| GET | `/api/items/new-arrivals` | New arrivals |
| GET | `/api/items/:id` | Single item |
| GET | `/api/items/:id/similar` | Similar items |
| PATCH | `/api/items/:id/view` | Track view |
| PATCH | `/api/items/:id/whatsapp-click` | Track WA click |
| POST | `/api/auth/login` | Admin login |

### Protected (Bearer JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items/admin/all` | All items for admin |
| GET | `/api/items/admin/analytics` | Full analytics |
| POST | `/api/items/admin/create` | Create item |
| PUT | `/api/items/admin/:id` | Update item |
| DELETE | `/api/items/admin/:id` | Delete item |
| GET | `/api/auth/me` | Current admin |
| PATCH | `/api/auth/change-password` | Change password |

---

## 🗄 MongoDB Schema

### Item
```js
{
  title, description, category (Gift|Card|Hall),
  displayPrice, actualPrice (hidden),
  image: { url, publicId },
  emoji, tags: { featured, trending, newArrival },
  analytics: { views, whatsappClicks },
  isActive, order, timestamps
}
```

### Admin
```js
{ username, password (bcrypt hashed), name, lastLogin, timestamps }
```

---

## 🚀 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy `build/` folder to Vercel
# Set env: REACT_APP_API_URL=https://your-backend.onrender.com/api
```

### Backend → Render / Railway
```
Root: backend/
Build: npm install
Start: node server.js
Env vars: MONGO_URI, JWT_SECRET, CLOUDINARY_*, ADMIN_USERNAME, ADMIN_PASSWORD, CLIENT_URL, NODE_ENV=production
```

### Database → MongoDB Atlas
1. Create free cluster at mongodb.com/atlas
2. Whitelist `0.0.0.0/0` for Render/Railway
3. Copy connection string to `MONGO_URI`

### Images → Cloudinary
1. Create free account at cloudinary.com
2. Copy Cloud Name, API Key, API Secret to `.env`

---

## 📱 Features

| Feature | Details |
|---------|---------|
| 🎁 Catalogue | Browse Gifts, Cards, Halls with filters & search |
| 💬 WhatsApp | Dynamic pre-filled messages per item with confirm popup |
| ❤️ Wishlist | localStorage-based, no login required |
| 🔥 Trending | Auto-populated by view count + admin tag |
| ⭐ Featured | Admin-controlled homepage section |
| ✨ New Arrivals | Admin-controlled, sorted by creation date |
| 🔍 Similar Items | Category + price proximity matching |
| 📊 Analytics | Views, WA clicks, conversion rate per item & category |
| 🔐 Admin Auth | JWT-secured admin panel |
| 🖼 Image Upload | Cloudinary CDN with auto-optimization |

---

## 📞 WhatsApp Number

Update `REACT_APP_WA_NUMBER` in frontend `.env` (format: country code + number, no +):
```
REACT_APP_WA_NUMBER=919876543210
```
