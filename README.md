# AttendEase – Personal College Attendance Management System

AttendEase is a personal college attendance tracker built to help students monitor their subjects, attendance logs, weekly timetable, and attendance analytics from both laptop and mobile devices.

> **Current Status:** Day 1 – Project Foundation Setup (React + Vite + Tailwind CSS frontend connected to an Express.js backend with a `/api/health` endpoint).

---

## Technology Stack

- **Frontend:** React.js (JavaScript) with Vite
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Backend:** Node.js with Express.js (JavaScript, ES Modules)
- **Database & ORM (Planned for later):** PostgreSQL + Prisma

---

## Folder Structure

```text
AttendEase/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── assets/             # Static images and icons
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Page-level views (DashboardPage)
│   │   ├── services/           # API request helpers (api.js)
│   │   ├── App.jsx             # Root component & backend status check
│   │   ├── index.css           # Tailwind CSS entry point
│   │   └── main.jsx            # React DOM mount
│   ├── .env.example            # Frontend environment variable template
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                     # Node.js + Express backend
│   ├── src/
│   │   ├── config/             # Environment config (env.js)
│   │   ├── controllers/        # Route handlers (healthController.js)
│   │   ├── middleware/         # 404 & error handling middleware
│   │   ├── routes/             # API route definitions (healthRoutes.js)
│   │   ├── app.js              # Express app setup (CORS, JSON, routes)
│   │   └── server.js           # HTTP server startup
│   ├── .env.example            # Backend environment variable template
│   └── package.json
├── .gitignore
└── README.md
```

---

## Installation Instructions

1. **Clone or open the project folder:**
   ```bash
   cd AttendEase
   ```

2. **Install backend dependencies & configure environment variables:**
   ```bash
   cd server
   npm install
   ```
   Create `server/.env` from `server/.env.example` (if not already present):
   ```env
   PORT=5000
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```

3. **Install frontend dependencies & configure environment variables:**
   ```bash
   cd ../client
   npm install
   ```
   Create `client/.env` from `client/.env.example` (if not already present):
   ```env
   VITE_API_BASE_URL=http://localhost:5000
   ```

---

## Running the Application

Open two terminal windows:

1. **Start the Backend (Express):**
   ```bash
   cd server
   npm run dev
   ```
   The API server will run at `http://localhost:5000`.

2. **Start the Frontend (React + Vite):**
   ```bash
   cd client
   npm run dev
   ```
   Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.

---

## Testing the Health-Check API

With the backend running, you can test `GET /api/health` in any of these ways:

- **Browser:** Open `http://localhost:5000/api/health`
- **Terminal (`curl`):**
  ```bash
  curl http://localhost:5000/api/health
  ```
- **Frontend UI:** Open `http://localhost:5173` and check the **Backend Connection Status** card on the dashboard.

Expected JSON response (`200 OK`):

```json
{
  "success": true,
  "status": "ok",
  "message": "AttendEase backend is running",
  "environment": "development",
  "timestamp": "2026-12-03T10:00:00.000Z"
}
```
