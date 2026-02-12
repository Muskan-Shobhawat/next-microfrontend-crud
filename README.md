# Micro-Frontend Architecture with CRUD Module (Next.js + Express)

This project demonstrates a micro-frontend architecture using:

- **Host Application** (Next.js)
- **Remote Application** (Next.js)
- **Backend API** (Express.js)

### 1️ Host Application (Next.js)
- Shared Header
- Shared Footer
- Dynamically loads Remote Application at runtime
- Runs on: http://localhost:3001

### 2️ Remote Application (Next.js)
- Contains the CRUD Module UI
- Fully independent frontend module
- Communicates with backend via REST APIs
- Runs on: http://localhost:3000

### 3️ Backend (Express.js)
- RESTful API for CRUD operations
- Runs on: http://localhost:5000

---

## Features

- Create Item
- Read Items
- Update Item
- Delete Item
- Clean UI using Tailwind CSS
- Clear separation between layout and business logic
- Independent Host and Remote apps

---

## Ports Used

| Service  | Port  |
|----------|--------|
| Backend  | 5000   |
| Remote   | 3000   |
| Host     | 3001   |

