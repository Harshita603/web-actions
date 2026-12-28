# WEB ACTIONS: Digital Solutions

Requires Node >= 22.22 and MongoDB (local or Atlas).

1. `npm run install:all`
2. Copy `backend/.env.example` to `backend/.env`, and `frontend/.env.example` to `frontend/.env`
- Set `JWT_SECRET` in `backend/.env`, then create an admin (see `backend/scripts/create-admin.js`). API reference: `backend/API.md`
3. Terminal 1: `npm run dev:backend`
4. Terminal 2: `npm run dev:frontend`
5. Open http://localhost:5173 (API check: http://localhost:5000/api/v1/health)
