# 🌸 She Can Foundation – Full Stack Web Application

## 📌 Overview

She Can Foundation is a full-stack web application designed to support and empower women through technology, mentorship, and community engagement. The platform allows users to submit their details through an interactive form, while administrators can securely view and manage submissions through a protected dashboard.

This project was developed as a Full Stack Development assignment using the MERN stack.

---

## ✨ Features

### User Features

* Modern and responsive landing page
* Beautiful UI built with React and Tailwind CSS
* Form submission with:

  * Name
  * Email
  * Message
* Success notification after submission
* Mobile-friendly design

### Admin Features

* Secure Admin Login
* JWT Authentication
* Protected Dashboard
* View all submitted forms
* MongoDB database integration

### Backend Features

* REST APIs using Express.js
* MongoDB Atlas database
* Form data storage
* Authentication middleware
* Error handling and validation

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* JWT Authentication
* BcryptJS

### Database

* MongoDB Atlas
* Mongoose ODM

---

## 📂 Project Structure

```text
sheCanFoundation/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Form.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

### Backend Setup

```bash
cd backend

npm install

npm start
```

Backend runs on:

```text
http://localhost:5000
```

---

## ⚙️ Environment Variables

Create a `.env` file inside backend:

```env
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string
```

---

## 🔐 Admin Login

```text
Email: admin@gmail.com
Password: admin123
```

---

## 📡 API Endpoints

### Form Routes

```http
POST /api/forms
```

Submit user form.

---

### Authentication Routes

```http
POST /api/auth/login
```

Admin login endpoint.

---

### Dashboard Route

```http
GET /api/forms
```

Returns all form submissions (Protected Route).

---

## 🎯 Future Improvements

* Forgot Password
* Email Notifications
* Search & Filter Dashboard
* Export Data to Excel
* Role-Based Authentication
* Analytics Dashboard
* Deployment on Vercel & Render

---

## 👩‍💻 Developed By

Vedika Vishwakarma

B.Tech Student | Full Stack Developer

---

## 📜 License

This project is developed for educational evaluation purposes.
