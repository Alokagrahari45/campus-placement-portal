# 🎓 Campus Placement & Internship Management Portal

A full-stack web application designed to simplify and manage the campus placement and internship process for students, recruiters, Training & Placement Officers (TPOs), and administrators.

The platform provides a centralized system for job postings, applications, recruitment tracking, interview management, and placement administration.

## 🌐 Live Deployment

- **Live Application:** https://alokagrahari45.github.io/campus-placement-portal/
- **Frontend:** React + Vite — GitHub Pages
- **Backend API:** Node.js + Express.js — Render
- **Database:** MongoDB Atlas
- **API Health Check:** https://campus-placement-portal-api-udgu.onrender.com/api/health

The frontend communicates with the backend through REST APIs over HTTPS.

> Note: The backend is hosted on Render's free tier and may take a little time to respond after periods of inactivity.

---

## ✨ Key Features

### 👨‍🎓 Student Module
- Student registration and login
- Student profile management
- Browse available jobs and internships
- View job descriptions and eligibility criteria
- Apply for job opportunities
- Upload and manage resumes
- Bookmark jobs for later
- Track application status
- View recruitment and interview updates

### 🏢 Recruiter Module
- Recruiter registration and login
- Recruiter profile management
- Create and manage job postings
- View applicants for posted jobs
- Review candidate applications
- Download applicant resumes
- Manage recruitment and applicant status

### 🧑‍💼 TPO Module
- Manage placement activities
- Monitor job postings and applications
- Manage recruitment drives
- Review and manage recruiter activities
- Track placement-related information

### 🛡️ Admin Module
- Manage users and roles
- Monitor platform activities
- Manage platform data
- Access administrative dashboard

---

## 🛠️ Technology Stack

### Frontend
- React.js 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Hook Form
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Zod
- Multer

### Deployment & Tools
- Git and GitHub
- GitHub Pages
- Render
- MongoDB Atlas
- Docker
- Postman
- VS Code

---

## 🏗️ Project Architecture

```text
campus-placement-portal/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── validators/
│   │
│   ├── uploads/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── public/
│   └── package.json
│
├── docs/
├── README.md
└── .gitignore
```

---

## 🚀 Getting Started (Local Setup)

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js (LTS version)
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Alokagrahari45/campus-placement-portal.git
```

```bash
cd campus-placement-portal
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Add any other environment variables required by your backend configuration.

Start the backend:

```bash
npm run dev
```

Backend will run at:

`http://localhost:5000`

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend will run at:

`http://localhost:5173`

---

## 🔌 API Overview

The backend provides RESTful APIs for managing different platform modules.

| Module | API Endpoint |
|---|---|
| Authentication | `/api/auth` |
| Jobs | `/api/jobs` |
| Students | `/api/students` |
| Recruiters | `/api/recruiters` |
| Applications | `/api/applications` |
| Bookmarks | `/api/bookmarks` |
| Notifications | `/api/notifications` |
| Interviews | `/api/interviews` |

**Base URL (Production):**

```text
https://campus-placement-portal-api-udgu.onrender.com/api
```

---

## 🔐 Security Features

The application uses security measures including:

- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control
- Protected API routes
- Request validation using Zod
- Secure HTTP headers using Helmet
- CORS configuration
- API rate limiting
- File upload validation

---

## 📸 Application

Visit the live application:

https://alokagrahari45.github.io/campus-placement-portal/

---

## 🎯 Project Objectives

- Simplify the campus placement process.
- Provide a centralized platform for students and recruiters.
- Improve job application tracking.
- Reduce manual placement management work.
- Provide a structured recruitment workflow.

---

## 🔮 Future Enhancements

- AI-based job recommendations
- Resume analysis and feedback
- Advanced placement analytics
- Email notification integration
- More detailed recruitment reports
- Enhanced interview scheduling

---

## 👨‍💻 Developer

**Alok Kumar Agrahari**

- GitHub: https://github.com/Alokagrahari45
- LinkedIn: https://www.linkedin.com/in/alok-agrahari/

---

## 📄 License

This project is licensed under the MIT License.

---

⭐ If you find this project useful, consider giving it a star on GitHub!
