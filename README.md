# Threads — Social Media Web Application

A full-stack social media web application inspired by Meta's **Threads**. Users can
register, log in, post threads, like and comment on posts, search for other users,
follow activity, and manage their own profile — all through a clean, animated React
interface backed by a Node.js/Express REST API and a MySQL database.

## Features

- **User authentication** — registration and login
- **Threads (posts)** — create, view, and delete your own threads
- **Likes** — like / unlike threads
- **Comments** — comment on threads
- **User search** — find other users by username
- **Profiles** — view your own and other users' profiles
- **Animated UI** — page transitions and micro-interactions with Framer Motion

## Tech Stack

| Layer     | Technologies                                              |
|-----------|-----------------------------------------------------------|
| Frontend  | React 18, Vite, React Router, Axios, Framer Motion        |
| Backend   | Node.js, Express 5, REST API                              |
| Database  | MySQL (`mysql2`)                                          |

## Project Structure

```
Threads/
├── backend/            # Express REST API
│   ├── server.js       # All routes + MySQL connection
│   └── package.json
└── frontend/
    └── snj/            # Vite + React client app
        ├── src/
        │   ├── components/   # Navbar, ThreadCard, AnimatedNavLink
        │   ├── pages/        # Login, Register, Feed, Profile, Search, ...
        │   └── styles/
        └── package.json
```

## API Endpoints

| Method | Route                | Description            |
|--------|----------------------|------------------------|
| POST   | `/users`             | Register a new user    |
| POST   | `/login`             | Log in                 |
| POST   | `/threads`           | Create a thread        |
| GET    | `/threads`           | Get all threads        |
| DELETE | `/threads/:id`       | Delete a thread        |
| POST   | `/likes`             | Like a thread          |
| DELETE | `/likes`             | Unlike a thread        |
| GET    | `/likes/:user_id`    | Get a user's likes     |
| POST   | `/comments`          | Add a comment          |
| GET    | `/users/search`      | Search users           |

## Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL server running locally

### 1. Database setup
Create a MySQL database named `threads_db` with `users`, `threads`, `comments`,
and `likes` tables. Update the connection details in `backend/server.js` if your
MySQL credentials differ:

```js
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "threads_db"
});
```

### 2. Run the backend
```bash
cd backend
npm install
npm start            # serves on http://localhost:5000
```

### 3. Run the frontend
```bash
cd frontend/snj
npm install
npm run dev          # serves on http://localhost:5173
```

Open the frontend URL in your browser and start posting.

## Notes
- This is a learning/portfolio project; passwords are stored in plain text for
  simplicity. For production use, hash passwords (e.g. bcrypt) and add JWT-based
  authentication.
