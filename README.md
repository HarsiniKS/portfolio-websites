Simple full-stack portfolio scaffold (Express + MongoDB)

Files added:
- server.js
- package.json
- .env.example
- routes/api.js
- controllers/*
- models/*
- public/* (frontend: index.html, css, js)

How to run:
1. copy .env.example to .env and fill values
2. npm install
3. npm run dev

API endpoints:
GET /api/profile
GET /api/projects
GET /api/skills
POST /api/contact

The contact endpoint validates, saves to MongoDB, and sends a notification email using SMTP (nodemailer).
