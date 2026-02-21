# PrimeTrade Assignment

Scalable web app with JWT authentication, protected dashboard, profile management, and CRUD tasks.

## Tech Stack

- Frontend: React + Vite + TailwindCSS + React Router + Axios
- Backend: Node.js + Express + MongoDB (Mongoose)
- Auth/Security: JWT, bcrypt hashing, route protection, request validation

## Features Implemented

### Frontend

- Responsive login/register flows with client-side validation
- Protected route for dashboard (`/dashboard`)
- Profile display and update form
- Task CRUD interface
- Task search and status filter
- Logout flow (token/session clear)

### Backend

- Signup/Login with JWT-based authentication
- Profile fetch/update API
- Task CRUD API with search and filter support
- Password hashing with `bcryptjs`
- JWT verification middleware
- Request validation and centralized error handling

## Project Structure

- `client/`: React app and UI logic
- `server/`: Express API and MongoDB models
- `docs/`: Postman collection

## Environment Variables

### Backend (`server/.env`)

```
PORT=5000
JWT_SECRET=your_jwt_secret_here
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

### Frontend (`client/.env.local`)

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Local Setup

1. Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

2. Start backend

```bash
cd server
npm run dev
```

3. Start frontend

```bash
cd client
npm run dev
```

4. Open app

- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:5000/health`

## API Summary

- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/profile` - Get current user profile (protected)
- `PUT /api/profile` - Update profile (protected)
- `GET /api/tasks?search=&status=` - List tasks with filter/search (protected)
- `POST /api/tasks` - Create task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## Scalability Notes (Production)

- Keep API modules isolated (`routes`, `controllers`, `models`, `middleware`) for independent scaling.
- Introduce service/repository layers for complex business logic and external integrations.
- Add Redis for caching hot profile/task queries.
- Add pagination and indexing for task-heavy accounts.
- Use background queues for expensive operations (notifications, analytics).
- Deploy with Docker + CI/CD + environment-based config management.
- Add API gateway/rate limiting, audit logs, and monitoring (OpenTelemetry + centralized logs).

# Primetrade.ai
