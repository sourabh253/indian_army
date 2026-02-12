# 🇮🇳 Indian Army Personnel Management System

A hackathon demo web application for real-time personnel accountability across Indian Army bases. This is a **frontend-only** system using React + Vite + TailwindCSS with LocalStorage for data persistence.

## 🎯 Features

- **Officer Dashboard**: View personnel strength and rank distribution across 7 army bases
- **Soldier Profiles**: Self-service profile submission with rank, regiment, and deployment details
- **Equipment Intelligence**: View operational assets (tanks, helicopters, howitzers, etc.) per base
- **Real-time Updates**: Instant synchronization across officer and soldier portals via LocalStorage
- **Preloaded Data**: Each base comes with 8-9 dummy soldiers and equipment inventory
- **Military UI**: Tactical design with dark panels, grid layouts, and military color palette

## 🏗️ Architecture

```
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── layout/       # NavBar, Footer, AppLayout
│   │   ├── cards/        # BaseCard, EquipmentCard
│   │   ├── base/         # BaseSummary, RankDistribution, SoldierTable
│   │   ├── forms/        # ProfileForm
│   │   └── routing/      # ProtectedRoute
│   ├── pages/            # Route pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Bases.jsx
│   │   ├── BaseDetail.jsx
│   │   ├── Profile.jsx
│   │   └── ...
│   ├── context/          # State management
│   │   ├── AuthContext.jsx
│   │   └── SoldierContext.jsx
│   ├── constants/        # Static data
│   │   ├── bases.js
│   │   ├── baseData.js   # Preloaded soldiers & equipment
│   │   └── options.js
│   └── utils/            # Helper functions
│       └── storage.js    # LocalStorage utilities
```

## 🚀 Quick Start

### Installation

```bash
cd indianarmy
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5174/`

### Build Production

```bash
npm run build
```

## 🔐 Authentication

### Head Officer Login
- **Email**: `officer@indianarmy.in`
- **Password**: `bharat`
- **Role**: Officer (can view all bases and equipment)

### Soldier Registration
- Create new account with any credentials
- Select "Soldier" role during signup
- Complete deployment profile with rank, regiment, and base

## 📍 Army Bases

System includes these 7 strategic bases:

1. **Jaipur Base** - Desert Shield Base (Rajasthan)
2. **Jodhpur Base** - Strike Corps Garrison (Rajasthan)
3. **Pathankot Base** - Sentinel Station (Punjab)
4. **Leh Base** - High-Altitude Command (Ladakh)
5. **Pune Base** - Southern Command HQ (Maharashtra)
6. **Srinagar Base** - Valley Response Base (J&K)
7. **Jaisalmer Base** - Camouflage Brigade (Rajasthan)

Each base has:
- 8-9 preloaded soldiers with ranks (Sepoy → Lieutenant Colonel)
- Equipment inventory (T-90 tanks, helicopters, howitzers, etc.)
- Real-time rank distribution analytics
- Operational strength badge

## 💾 Data Storage

All data persists in **browser LocalStorage**:

- `army_users` – Authentication accounts
- `army_active_user` – Current logged-in user
- `army_soldiers` – Registered soldier profiles

Preloaded soldiers from `baseData.js` are **always merged** with user-registered soldiers—no overwrites.

## 🎨 Design System

**Colors**:
- Primary: Army Green (#4B5320)
- Accent: Saffron (#FF9933)
- Text: Sand (#C2B280)
- Dark backgrounds: Charcoal (#1A1A1A)

**Typography**:
- Display: Oswald
- Body: Source Sans 3
- Spacing: Tactical grid alignment

**Components**:
- Dark military panels with borders
- Hover animations for interactivity
- Responsive grid layouts

## 📊 Base Dashboard Structure

When an officer clicks a base:

1. **Base Summary** – Strength count + operational readiness badge
2. **Equipment Section** – Grid of operational assets with quantity & status
3. **Rank Distribution** – Bar charts showing rank mix
4. **Soldier Roster** – Sortable table with soldier details
5. **Key Stats** – Rank groups, last update timestamp, readiness notes

## 🧠 Smart Features

✅ **Live Merge**: User-registered soldiers + preloaded soldiers displayed together  
✅ **Instant Updates**: Counts refresh immediately after soldier registration  
✅ **Role-based Routes**: Officer sees `/bases`, Soldier sees `/profile`  
✅ **Equipment Cards**: Hover animations with type-color coding  
✅ **Responsive Design**: Mobile-to-desktop optimized  

## 🚫 Limitations (Hackathon Demo)

- No backend APIs
- No database persistence (lost on browser clear)
- No real authentication (password stored in LocalStorage)
- No image uploads (placeholder equipment cards)
- Limited to 7 bases and predefined equipment

## 📱 Routes

| Route | Role | Purpose |
|-------|------|---------|
| / | Public | Home page |
| /login | Public | Officer/Soldier login |
| /signup | Public | Create new account |
| /bases | Officer only | List all bases |
| /base/:id | Officer only | Base detailed dashboard |
| /profile | Soldier only | Deployment profile entry |
| /about | Public | System information |
| /contact | Public | Contact form |

## 🛠️ Tech Stack

- **React 19** – UI library
- **Vite 7** – Build tool
- **TailwindCSS 3.4** – Styling
- **React Router v6** – Navigation
- **Context API** – State management
- **LocalStorage API** – Data persistence

## 📄 Responsive Breakpoints

- Mobile: 320px–768px
- Tablet: 768px–1024px
- Desktop: 1024px+

## ✅ Checkpoints

- [x] Preloaded soldiers (8-9 per base)
- [x] Equipment display with cards
- [x] Landing page layout updated
- [x] Rank distribution analytics
- [x] Role-based routing
- [x] LocalStorage persistence
- [x] Hover animations
- [x] Responsive design
- [x] Military UI theme

## 📝 License

Hackathon demo for 🇮🇳 Indian Army Personnel Awareness System.

---

**Status**: ✅ Production Build Ready  
**Version**: 1.0.0  
**Last Update**: February 2026
