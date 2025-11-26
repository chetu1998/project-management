# MERN Task Manager
Backend in /backend
Frontend in /frontend
Run backend: set .env then npm install && npm run dev
Run frontend: npm install && npm run start (uses webpack dev server)
First registered user becomes ADMIN
APIs:
POST /api/auth/register
POST /api/auth/login
Protected routes require Authorization: Bearer <token>
Projects endpoints: /api/projects
