# Course Management System

A full-stack course management web app built with React + Vite (frontend) and JSON Server (mock backend).

This project supports:

- User authentication (user/admin role)
- Course listing and course details
- Admin-only course creation, update, and delete
- Protected routes based on login and role

## Project Structure

```
Course/
  backend/
    db.json
  COURSE-MANAGEMENT/
    src/
      Components/
      pages/
    public/
    package.json
```

## Tech Stack

- Frontend: React 19, Vite 8, React Router DOM, Tailwind CSS v4
- Backend (mock API): JSON Server
- HTTP client: Axios
- Notifications: react-hot-toast
- Utilities: uuid

## Features

- Sign up with role (`user` or `admin`)
- Login with email, password, and role
- Persistent login using `localStorage`
- Browse all available courses
- View detailed course page
- Admin capabilities:
  - Add course
  - Update course
  - Delete course
- Route protection:
  - `ProtectedRoutes`: requires logged-in user
  - `PrivateRoutes`: requires admin role

## Existing Routes (Frontend)

- `/` -> Course list (protected)
- `/course/:id` -> Course details
- `/login` -> Login page
- `/signup` -> Signup page
- `/cart` -> Cart page (protected, currently placeholder)
- `/add` -> Add course (admin only)
- `/update/:id` -> Update course

## Backend Data (Current)

The backend uses `backend/db.json` with collections:

- `users`
- `course`
- `cart`

## Quick Start

### 1. Install frontend dependencies

From `COURSE-MANAGEMENT`:

```bash
npm install
```

### 2. Start mock backend (JSON Server)

From `backend`:

```bash
npx json-server --watch db.json --port 3000
```

### 3. Start frontend

From `COURSE-MANAGEMENT`:

```bash
npm run dev
```

Frontend runs on Vite dev server (usually `http://localhost:5173`).

## API Endpoints Used

Base URL: `http://localhost:3000`

- `GET /course`
- `GET /course/:id`
- `POST /course`
- `PUT /course/:id`
- `DELETE /course/:id`
- `POST /users`
- `GET /users?email=<email>&password=<password>&role=<role>`
- `GET /users?email=<email>`

## Demo Credentials (from db.json)

- Admin:
  - Email: `admin@gmail.com`
  - Password: `admin123`
  - Role: `admin`
- User:
  - Email: `user@gmail.com`
  - Password: `user123`
  - Role: `user`

## Available Scripts (Frontend)

From `COURSE-MANAGEMENT`:

- `npm run dev` -> Start development server
- `npm run build` -> Build production bundle
- `npm run preview` -> Preview production build
- `npm run lint` -> Run ESLint

## Current Limitations / Notes

- Cart pages/components exist but are placeholders right now.
- Auth is frontend-based using `localStorage` (not production secure).
- Login checks credentials via query params against JSON Server.
- `UpdateCourse` route is currently not role-protected in router config.

## Deployment Notes

For GitHub upload:

- Keep `backend/db.json` for demo data.
- Add screenshots/gif in repository for better presentation (optional).
- Consider adding environment variables for API base URL in future.

## License

This project is for learning and practice purposes.
