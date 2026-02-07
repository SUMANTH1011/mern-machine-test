# MERN Machine Test Application

## Features

- Admin Login using JWT
- Add & Manage Agents
- Upload CSV/XLSX File
- Automatic Task Distribution among 5 Agents
- MongoDB Atlas Integration
- Protected Routes with Authentication
- Bootstrap UI

---

## Tech Stack

- MongoDB
- Express.js
- React.js
- Node.js
- JWT Authentication
- Multer for File Upload
- CSV Parser

---

## Setup Instructions

### 1. Clone the repository

git clone <repository-url>


---

### 2. Backend Setup



cd backend
npm install


Create `.env` file inside backend:



MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Run backend:



node server.js


---

### 3. Frontend Setup



cd frontend
npm install
npm start


Frontend runs on:


http://localhost:3000


---

## How It Works

1. Admin logs in.
2. Add 5 agents.
3. Upload CSV file.
4. Tasks are distributed equally using round-robin logic.
5. Distributed tasks are displayed grouped by agent.

---

## Task Distribution Logic

- If total tasks divisible by 5 → equal distribution.
- If not divisible → remaining tasks assigned sequentially.

---

## Video Demonstration