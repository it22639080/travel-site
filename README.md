# 🌴 CeylonTours — AI-Powered Sri Lanka Travel Platform

> Full-stack travel platform with cinematic UI, AI trip planner, NLP chatbot, JWT auth, and microservice architecture.


---

## 📋 Overview

CeylonTours is a production-grade full-stack web application for Sri Lanka tourism. It combines:

- A **cinematic React frontend** with Ken Burns parallax hero, masonry gallery, and scroll animations
- A **Node.js REST API** with JWT authentication, MongoDB, and 15+ endpoints
- A **Python FastAPI AI microservice** that generates personalised day-by-day itineraries
- A **Rasa NLP chatbot** (fully offline, no API cost) trained on 400+ Sri Lanka travel examples
- **Protected routes** — public, private, auth, and admin levels
- **Role-based access** — tourist and admin roles with separate dashboards

---

## 🏗️ Architecture

```
React (Vercel :3000)
    │
    ├──► Node.js API (Railway :5000) ──► MongoDB Atlas
    │
    ├──► Python FastAPI (Railway :8000)   [AI itinerary]
    │
    └──► Rasa NLP (Railway :5005)         [Travel chatbot]
```

---

## ✨ Key Features

### Frontend
- Cinematic 5-slide hero with Ken Burns zoom + mouse parallax
- `DestinationsPage` — search, category filter, sort by price/rating
- `DestinationDetail` — photo gallery strip, lightbox, sticky booking sidebar
- `GalleryPage` — Pinterest masonry grid + fullscreen lightbox
- `PlannerPage` — 3-step AI itinerary generator (real day-by-day output)
- `LoginPage` / `RegisterPage` — split-panel with Sri Lanka photo slideshow
- `DashboardPage` — bookings, saved trips, working settings + password change
- Protected route system (public / private / auth / admin)
- Floating Rasa chatbot widget on every page

### Backend
- `POST /api/auth/register` — bcrypt hashed passwords, JWT token returned
- `POST /api/auth/login` — verifies password, returns JWT
- `GET /api/destinations` — filter by category, search by name, sort
- `POST /api/bookings` — creates booking, sends confirmation email
- `GET /api/admin/stats` — revenue, booking counts, recent activity
- Rate limiting, helmet security headers, CORS configured

### AI Chatbot (Rasa)
- 40 intents covering all Sri Lanka travel topics
- 400+ training examples in `data/nlu.yml`
- Fully offline — no OpenAI API key needed, no ongoing cost
- Trained with DIET Classifier + TED Policy

---

## 🗂️ Folder Structure

```
Travel-Project/
├── src/                    ← React frontend (Vite)
│   ├── pages/              ← All page components
│   ├── components/         ← Navbar, Hero, Sections, Chatbot
│   ├── services/           ← API + AI service calls
│   └── data/               ← destinations.js (12 destinations)
│
├── backend/                ← Node.js + Express REST API
│   ├── models/             ← User, Package, Booking, Review
│   ├── routes/             ← auth, destinations, packages, bookings
│   ├── controllers/        ← Business logic
│   └── middleware/         ← JWT protect + adminOnly
│
└── rasa-chatbot/           ← Rasa NLP chatbot
    ├── data/
    │   ├── nlu.yml         ← 400+ training examples
    │   ├── stories.yml     ← 20 conversation flows
    │   └── rules.yml       ← Hard rules
    └── domain.yml          ← 40 intents + all responses
```

---

## 🚀 Run Locally

**Prerequisites:** Node.js 18+, Python 3.10, MongoDB Atlas account

### 1. Frontend
```bash
cd Travel-Project
cp .env.example .env.local        # add VITE_API_URL and VITE_RASA_URL
npm install
npm run dev                       # → http://localhost:3000
```

### 2. Backend
```bash
cd backend
cp .env.example .env              # add MONGODB_URI and JWT_SECRET
npm install
node scripts/seed.js              # seed packages + admin user
npm run dev                       # → http://localhost:5000
```

### 3. Rasa Chatbot
```bash
cd rasa-chatbot
python -m venv venv
venv\Scripts\activate             # Windows
pip install rasa==3.6.20
rasa train
rasa run --enable-api --cors "*" --port 5005
```

---

## 🔑 Environment Variables

### Frontend `.env.local`
```
VITE_API_URL=http://localhost:5000
VITE_RASA_URL=http://localhost:5005
```

### Backend `.env`
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ceylontours
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
```

---

## 📄 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Login → JWT |
| GET | `/api/auth/me` | 🔒 | Get current user |
| PATCH | `/api/auth/me` | 🔒 | Update profile |
| GET | `/api/destinations` | — | All destinations |
| GET | `/api/destinations/:slug` | — | Single destination |
| GET | `/api/packages` | — | All packages |
| POST | `/api/bookings` | 🔒 | Create booking |
| GET | `/api/bookings/mine` | 🔒 | My bookings |
| GET | `/api/admin/stats` | 👑 | Revenue stats |

---

## 💼 Developer's Other Projects

| Project | Stack | Description |
|---------|-------|-------------|
| **CI/CD Pipeline** | Jenkins · Docker · Kubernetes | Automated pipeline to build Docker images and deploy to a Kubernetes cluster |
| **CI/CD Automation** | GitHub Actions · Docker · MERN | Build, test, and deploy workflow — reduced manual deployment time by 60% |
| **Real-Time Chat App** | MERN · Socket.IO | Two-way real-time messaging with auth, message persistence, and user presence detection |
| **Gym Management System** | MERN | Role-based dashboards (Admin/User) — registration, attendance, feedback, session management |
| **E-Commerce System** | React · .NET · Stripe | Full e-commerce platform with Stripe payment gateway and role-based access |
| **Assistive App for Visually Impaired** *(Ongoing)* | Flutter · Flask · Deep Learning | Accessibility app with audio feedback using computer vision and deep learning |
| **Social Support & Skill Platform** | MERN | Modules for events, skills, fundraising, and community interaction |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, CSS Modules, Hash Router |
| Fonts | Cormorant Garamond, Jost |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB Atlas |
| Auth | JWT, bcrypt |
| AI Service | Python, FastAPI |
| NLP Chatbot | Rasa 3.6, DIET Classifier |
| Email | Nodemailer + Gmail |
| Frontend Deploy | Vercel |
| Backend Deploy | Railway.app |

---

## 📜 Licence

MIT — Built with ♥ in Sri Lanka 🇱🇰

---

*Replace the placeholder URLs above with your real Vercel and Railway links before pushing.*
