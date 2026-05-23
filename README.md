# 🏥 HealthMate

A full-stack AI health companion web application built with React, Express, and PostgreSQL. HealthMate provides intelligent health tracking, emergency SOS alerts, medication reminders, medical report management, and multilingual support.

---

## ✨ Features

- 🔐 **Secure Authentication** — Cookie-based JWT sessions with bcrypt password hashing
- 📊 **Health Dashboard** — Log and track daily health metrics (blood pressure, heart rate, weight, etc.)
- 📋 **Medical Reports** — Upload and manage medical report metadata with simulated extraction
- 🆘 **Emergency SOS** — GPS-aware emergency alerts with rate limiting and contact management
- 💊 **Medication Reminders** — Create, toggle, and delete care schedule reminders
- 🌐 **Multilingual** — English, Hindi (हिन्दी), and Tamil (தமிழ்) support
- 🚀 **Vercel Ready** — Configured for serverless deployment out of the box

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, TailwindCSS, shadcn/ui |
| Backend | Node.js, Express 4 |
| Database | PostgreSQL via [Neon](https://neon.tech) (serverless) |
| ORM | Drizzle ORM |
| Auth | JWT + bcryptjs + HTTP-only cookies |
| Deployment | Vercel (frontend + serverless API) |

---

## 📁 Project Structure

```
HealthMate/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # UI components (Dashboard, EmergencySOS, etc.)
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utilities and query client
│   │   └── pages/        # Route pages
│   └── index.html
├── server/               # Express backend
│   ├── auth.ts           # JWT middleware and password utilities
│   ├── db.ts             # Neon PostgreSQL connection
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # All API route handlers
│   ├── storage.ts        # Database query layer (Drizzle)
│   └── vite.ts           # Vite dev server integration
├── shared/
│   └── schema.ts         # Drizzle schema + Zod types (shared between client & server)
├── vercel.json           # Vercel deployment configuration
├── drizzle.config.ts     # Drizzle Kit configuration
└── vite.config.ts        # Vite build configuration
```

---

## 🚀 Getting Started (Local Development)

### Prerequisites

- Node.js 18+
- A [Neon](https://neon.tech) PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/Bishnukumar2808/HealthMate.git
cd HealthMate
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the project root:

```env
# Neon PostgreSQL connection string
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require

# JWT signing secret (use a long random string)
JWT_SECRET=your_secure_random_secret_here
```

> ⚠️ **Never commit your `.env` file.** It is already excluded via `.gitignore`.

### 4. Push the database schema

```bash
npm run db:push
```

### 5. Start the development server

```bash
npm run dev
```

Open **http://127.0.0.1:5000** in your browser.

---

## 📡 API Routes

### Authentication
| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a session cookie |
| POST | `/api/auth/logout` | Clear the session cookie |
| GET | `/api/auth/me` | Get the currently authenticated user |

### Health Metrics
| Method | Route | Description |
|---|---|---|
| GET | `/api/metrics` | Fetch all metrics for the current user |
| POST | `/api/metrics` | Log a new health metric entry |

### Medical Reports
| Method | Route | Description |
|---|---|---|
| GET | `/api/reports` | List all uploaded reports |
| POST | `/api/reports` | Upload report metadata (triggers background parsing) |

### Emergency
| Method | Route | Description |
|---|---|---|
| GET | `/api/contacts` | List emergency contacts |
| POST | `/api/contacts` | Add an emergency contact |
| PUT | `/api/contacts/:id` | Update contact availability |
| GET | `/api/emergency/logs` | View SOS alert history |
| POST | `/api/emergency/logs` | Trigger a new SOS alert (rate limited) |

### Reminders
| Method | Route | Description |
|---|---|---|
| GET | `/api/reminders` | List all reminders |
| POST | `/api/reminders` | Create a new reminder |
| PATCH | `/api/reminders/:id` | Toggle reminder completion |
| DELETE | `/api/reminders/:id` | Delete a reminder |

---

## ☁️ Deploying to Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → Import `Bishnukumar2808/HealthMate`
2. Add environment variables in **Settings → Environment Variables**:
   - `DATABASE_URL` — your Neon connection string
   - `JWT_SECRET` — your signing secret
3. Set **Framework Preset** to `Other`
4. Click **Deploy**

Vercel reads `vercel.json` automatically to route `/api/*` to the Express serverless handler and serve the Vite-built frontend as static assets.

---

## 🔒 Security

- Passwords are hashed with **bcryptjs** (10 salt rounds)
- Sessions use **HTTP-only cookies** (not accessible from JavaScript)
- Auth and SOS routes are **rate limited** via `express-rate-limit`
- Request payloads are capped at **5MB**
- Stack traces are **never exposed** to clients — only sanitized error messages

---

## 📝 License

MIT
