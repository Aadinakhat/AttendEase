# AttendEase – Personal College Attendance Management System

AttendEase is a personal college attendance tracker built to help students monitor their subjects, attendance logs, weekly timetable, and attendance analytics from both laptop and mobile devices.

> **Current Status:** Day 3 – Backend Architecture & Reliable Database Integration (Layered Express backend connected to PostgreSQL via Prisma ORM, live `/api/health` database check, centralized error handling, and `db:check` verification).

---

## Technology Stack

- **Frontend:** React.js (JavaScript) with Vite
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Backend:** Node.js with Express.js (JavaScript, ES Modules)
- **Database & ORM:** PostgreSQL + Prisma ORM (`@prisma/client` + `@prisma/adapter-pg`)

---

## Folder Structure

```text
AttendEase/
├── client/                         # React + Vite frontend
│   ├── src/
│   │   ├── assets/                 # Static images and icons
│   │   ├── components/             # Reusable UI components
│   │   ├── pages/                  # Page-level views (DashboardPage)
│   │   ├── services/               # API request helpers (api.js)
│   │   ├── App.jsx                 # Root component & backend status check
│   │   ├── index.css               # Tailwind CSS entry point
│   │   └── main.jsx                # React DOM mount
│   ├── .env.example                # Frontend environment variable template
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                         # Node.js + Express backend
│   ├── prisma/
│   │   ├── migrations/             # Version-controlled SQL migrations
│   │   └── schema.prisma           # Database models, enums, and relations
│   ├── src/
│   │   ├── config/                 # Environment validation (env.js) & Prisma setup (database.js)
│   │   ├── controllers/            # HTTP request/response handlers (healthController.js)
│   │   ├── middleware/             # 404 handler (notFound.js) & central error handler (errorHandler.js)
│   │   ├── routes/                 # API route definitions (healthRoutes.js)
│   │   ├── scripts/                # Standalone CLI scripts (testDbConnection.js)
│   │   ├── services/               # Business & database check logic (healthService.js)
│   │   ├── app.js                  # Express app configuration (CORS, JSON, routes, error middleware)
│   │   └── server.js               # Database startup check, HTTP server listen, graceful shutdown
│   ├── .env.example                # Backend environment variable template
│   ├── package.json
│   └── prisma.config.js            # Prisma 7 CLI & migration configuration
├── .gitignore
└── README.md
```

### Important Backend Folders Explained

- `server/prisma/` — Holds `schema.prisma` (the blueprint for all 6 database tables) and SQL migration history.
- `server/src/config/` — Centralizes startup configuration: `env.js` validates required environment variables (`DATABASE_URL`, `PORT`, `NODE_ENV`), and `database.js` creates and exports one reusable Prisma Client instance.
- `server/src/routes/` — Maps URL paths and HTTP methods (like `GET /api/health`) to controller functions.
- `server/src/controllers/` — Handles HTTP requests (`req`) and sends JSON responses (`res`) without embedding raw database logic.
- `server/src/services/` — Contains application logic and database queries (e.g., `healthService.js` checks PostgreSQL reachability).
- `server/src/middleware/` — Cross-cutting Express handlers: `notFound.js` handles unknown routes (`404`) and `errorHandler.js` catches errors centrally so routes stay clean.
- `server/src/scripts/` — Utility scripts run from the terminal, such as `testDbConnection.js` for verifying PostgreSQL connectivity.

---

## Environment Configuration

1. **Backend (`server/.env`):**
   Copy `server/.env.example` to `server/.env` and replace `YOUR_POSTGRES_PASSWORD` with your local PostgreSQL password:
   ```env
   PORT=5000
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   DATABASE_URL="postgresql://postgres:YOUR_POSTGRES_PASSWORD@localhost:5432/attendease_db?schema=public"
   ```
   > Never commit `server/.env` or place database credentials in `client/`.

2. **Frontend (`client/.env`):**
   Copy `client/.env.example` to `client/.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:5000
   ```

---

## Installation & Setup Commands

1. **Install backend dependencies & generate Prisma Client:**
   ```bash
   cd server
   npm install
   npm run prisma:generate
   ```

2. **Apply database migrations (with PostgreSQL running and `attendease_db` created):**
   ```bash
   npm run prisma:migrate
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../client
   npm install
   ```

---

## Running the Application

Open two terminal windows:

1. **Start the Backend (Express):**
   - Development mode (auto-restarts on file edits):
     ```bash
     cd server
     npm run dev
     ```
   - Standard mode:
     ```bash
     cd server
     npm start
     ```
   The API server runs at `http://localhost:5000`.

2. **Start the Frontend (React + Vite):**
   ```bash
   cd client
   npm run dev
   ```
   Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## Database Connectivity Verification

Verify that Prisma Client can connect to PostgreSQL and inspect tables in the `public` schema:

```bash
cd server
npm run db:check
```

Expected output when healthy:
```text
Testing PostgreSQL connection via Prisma Client...
Database connection succeeded.
Tables in public schema: [
  'AppSettings',
  'AttendanceRecord',
  'AttendanceSession',
  'Subject',
  'TimetableSlot',
  'User',
  '_prisma_migrations'
]
```

---

## Testing the Health-Check API

`GET /api/health` checks both whether Express is running and whether PostgreSQL responds through Prisma.

- **Browser:** Open `http://localhost:5000/api/health`
- **Terminal (`curl`):**
  ```bash
  curl http://localhost:5000/api/health
  ```
- **Frontend UI:** Open `http://localhost:5173` and check the **Backend Connection Status** card.

**Expected response when PostgreSQL is reachable (`200 OK`):**
```json
{
  "success": true,
  "status": "ok",
  "message": "AttendEase backend is running",
  "database": "connected",
  "environment": "development",
  "timestamp": "2026-12-05T10:00:00.000Z"
}
```

**Expected response when PostgreSQL is unavailable (`503 Service Unavailable`):**
```json
{
  "success": false,
  "status": "error",
  "message": "AttendEase backend is running, but the database is unavailable",
  "database": "disconnected",
  "environment": "development",
  "timestamp": "2026-12-05T10:00:00.000Z"
}
```

---

## Common Setup Errors and Solutions

- **`Missing required environment variable: DATABASE_URL`**
  - Ensure `server/.env` exists (copied from `server/.env.example`) and defines `DATABASE_URL`.
- **`ECONNREFUSED` when running `npm run db:check` or starting the server**
  - PostgreSQL is not running or is using a different port. Start the PostgreSQL Windows service (`postgresql-x64-*`) and confirm port `5432` matches `DATABASE_URL`.
- **`password authentication failed for user "postgres"` (`28P01`)**
  - The password in `server/.env` does not match your PostgreSQL password, or special characters (such as `@`, `#`, `:`, `/`, `%`) need URL-encoding (for example `@` -> `%40`).
- **`database "attendease_db" does not exist` (`3D000`)**
  - Create `attendease_db` in pgAdmin 4 or `psql`, then run `npm run prisma:migrate` inside `server/`.
- **Cannot find `src/generated/prisma/client.ts`**
  - Run `npm run prisma:generate` inside `server/` to generate the Prisma Client files.
