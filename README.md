# HD-hub 🎬
A movie streaming platform frontend built with React + Vite, backed by a Node.js/Express REST API with SQLite for persistent storage.

## Tech Stack
| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 19, Vite, React Router v7         |
| Backend    | Node.js, Express 4                      |
| Database   | SQLite (via `better-sqlite3`)           |
| Auth       | JWT (`jsonwebtoken`) + bcrypt passwords |
| Movie Data | TMDB API                                |
|------------|-----------------------------------------|

## Project Structure
```
📁 project-root/
├── 📁 backend/
│   ├── 📁 data/
│   │   └── streamvault.db
│   ├── 📁 src/
│   │   ├── 📁 db/
│   │   │   ├── database.js
│   │   │   └── middleware/
│   │   ├── 📁 routes/
│   │   │   ├── auth.js
│   │   │   ├── users.js
│   │   │   └── index.js
│   │   └── auth.js
│   ├── package.json
│   ├── package-lock.json
│   └── npm-lock.yaml
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Intro-overlay.jsx
│   │   ├── MovieCard.jsx
│   │   ├── NavBar.jsx
│   │   ├── SearchBar.jsx
│   │   └── TrendingNow.jsx
│   ├── 📁 context/
│   │   └── authContext.jsx
│   ├── 📁 pages/
│   │   ├── Details.jsx
│   │   ├── Downloads.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── notifications.jsx
│   │   ├── profile.jsx
│   │   ├── SearchResults.jsx
│   │   ├── watch.jsx
│   │   └── watchlist.jsx
│   ├── 📁 services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-lock.yaml
├── README.md
├── vercel.json
└── vite.config.js
```

## Setup Instructions

### 1. Frontend
```bash
# From project root
npm install        # or: pnpm install
npm run dev        # http://localhost:5173
```

### 2. Backend
```bash
cd backend
npm install
npm run dev        # http://localhost:5000
```

> Vite proxies `/api` → `http://localhost:5000` in dev mode automatically.

### Environment Variables
**`backend/.env`**
```
PORT=5000
JWT_SECRET=change_this_before_deploying
JWT_EXPIRES_IN=7d
DB_PATH=./data/streamvault.db
```

**`.env`** (frontend root)
```
VITE_API_URL=/api
```

## API Endpoints

### Auth
| Method | Path                 | Auth | Description       |
|--------|----------------------|------|-------------------|
| POST   | `/api/auth/register` | No   | Create account    |
| POST   | `/api/auth/login`    | No   | Login → JWT token |
| GET    | `/api/auth/me`       | Yes  | Get current user  |

### Users
| Method | Path                       | Auth | Description          |
|--------|----------------------------|------|----------------------|
| GET    | `/api/users/me`            | Yes  | Get profile          |
| PATCH  | `/api/users/me`            | Yes  | Update name/password |
| GET    | `/api/users/watchlist`     | Yes  | Get watchlist        |
| POST   | `/api/users/watchlist`     | Yes  | Add to watchlist     |
| DELETE | `/api/users/watchlist/:id` | Yes  | Remove from watchlist|
| GET    | `/api/users/history`       | Yes  | Watch history        |
| POST   | `/api/users/history`       | Yes  | Log watched movie    |

## Database Schema
```sql
users         (id, name, email, password[bcrypt], plan, created_at)
watchlist     (id, user_id→users, movie_id, title, poster_path, added_at)
watch_history (id, user_id→users, movie_id, title, poster_path, watched_at)
```

## Deployment
1. Deployed frontend to **Vercel / Netlify** — set `https://h-dhub-infs-project.vercel.app`
2. Deployed backend to **Render** - set `https://dashboard.render.com/web/srv-d7o6lk1kh4rs73bjmqi0`
3. Deployed databse to **Render** - set `https://dashboard.render.com/d/dpg-d7o6mg67r5hc73b8p900-a`

## Live URL