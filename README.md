<div align="center">

# 🎓 Campus Placement & Internship Management Portal

**An Enterprise-Grade, Full-Stack Campus Placement & Corporate Recruitment Ecosystem**

[![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%20%7C%20TailwindCSS-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-MongoDB%20%7C%20Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Security](https://img.shields.io/badge/Auth-JWT%20%7C%20Bcrypt%20%7C%20RBAC-red?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Docker](https://img.shields.io/badge/Container-Docker%20%7C%20Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)

*Designed & engineered as an end-to-end recruitment platform connecting Students, Corporate Recruiters, College Placement Cells, and Administrators through a unified, production-style SaaS portal.*

---

[🌐 Single Access URL](#-single-url-architecture) • [✨ Core Features](#-core-features--role-capabilities) • [🏗️ System Architecture](#️-system-architecture) • [🚀 Quick Start](#-quick-start-guide) • [📡 API Reference](#-rest-api-endpoints) • [👥 Demo Accounts](#-pre-configured-demo-accounts)

---

</div>

## 📌 Executive Summary

Modern campus recruitment processes often suffer from fragmented communication, manual eligibility filtering, missing vacancy updates, and lack of applicant status transparency. 

The **Campus Placement & Internship Management Portal** solves this by establishing a centralized, role-based platform that automates the entire recruitment lifecycle:
- **For Students:** Discover verified openings from Fortune 500 tech firms, check real-time eligibility (CGPA, backlogs, branch, graduation year), manage PDF resumes, bookmark jobs, apply directly with duplicate prevention, and track assessment/interview stages.
- **For Recruiters:** Publish campus drives and vacancies, manage applicant pipelines, download candidate resumes, schedule multi-round interviews, and shortlist candidates.
- **For Placement Officers (TPO):** Supervise college-wide drives, verify recruiter profiles, approve job postings, monitor department placement statistics, and export audit reports.
- **For System Admins:** Complete governance of users, academic departments, roles, platform logs, and system health.

---

## 🌐 Single-URL Architecture

The entire project operates smoothly under **ONE SINGLE UNIFIED URL**:
### 👉  https://alokagrahari45.github.io/campus-placement-portal/

> No separate links for Login, Register, Dashboards, or Backend are exposed to the user. The Vite development server seamlessly proxies `/api` and `/uploads` directly to the Express backend internally.

```mermaid
flowchart TD
    Start["http://localhost:5173 (Landing / Login)"] -->|"Click 'Register now'"| Reg["Registration Component (/register)"]
    Reg -->|"Submit Valid Profile"| Start
    Start -->|"Authenticate (JWT + RBAC)"| Router{"Role Dispatcher"}
    Router -->|Role: Student| S_Dash["Student Workspace (/student/dashboard)"]
    Router -->|Role: Recruiter| R_Dash["Recruiter Workspace (/recruiter/dashboard)"]
    Router -->|Role: Placement Officer| P_Dash["Placement Cell Workspace (/placement/dashboard)"]
    Router -->|Role: Admin| A_Dash["Administration Workspace (/admin/dashboard)"]
    S_Dash -->|"Click Sign Out"| Start
    R_Dash -->|"Click Sign Out"| Start
    P_Dash -->|"Click Sign Out"| Start
    A_Dash -->|"Click Sign Out"| Start
```

---

## ✨ Core Features & Role Capabilities

### 👨‍🎓 1. Student Module
* **Dynamic Job Board:** 25+ real corporate partner listings (Google, Microsoft, Amazon, Meta, Adobe, Flipkart, TCS, Infosys, Wipro, Accenture, Deloitte, etc.).
* **Dual Application Flow:**
  - **Apply via Campus Portal:** Records application into database, verifies eligibility, triggers recruiter review, and prevents duplicates.
  - **Direct Official Career Link:** 1-click verified redirect to the company's official corporate career portal.
* **Automated Eligibility Engine:** Dynamically calculates eligibility based on:
  - Minimum CGPA criteria
  - Active backlog limits
  - Eligible engineering branches (CSE, IT, ECE, ME)
  - Graduation batch year
  - Application deadline timestamp
* **Resume & Portfolio Management:** Upload PDF resumes with secure file type validation, preview, and update GitHub/LinkedIn handles.
* **Bookmarks & Saved Jobs:** Save interesting jobs to a shortlist with instant persistent sync.
* **Lifecycle Application Tracking:** Real-time visual timeline showing statuses: `Applied` ➔ `In Review` ➔ `Shortlisted` ➔ `Interview Scheduled` ➔ `Selected` / `Rejected` / `Withdrawn`.
* **Interview Schedule Viewer:** Live view of technical discussions, round details, meeting links, and venues.

### 🏢 2. Corporate Recruiter Module
* **Job Requisition Publishing:** Create full-time and internship requisitions with work mode, package, skills, vacancies, and selection rounds.
* **Applicant Pipeline Management:** Filter applicants by CGPA, skills, branch, and status.
* **Resume Viewer & Download:** 1-click preview and download of student PDF resumes.
* **Interview Scheduler:** Set date, time, interview type (Virtual/In-Person), meeting link, round number, and custom candidate notes.
* **CSV Export:** Export applicant lists and candidate details for internal HR processing.

### 🏛️ 3. Placement Officer (TPO) Module
* **Campus Recruitment Drives:** Organize and broadcast centralized placement drives across college departments.
* **Recruiter Verification:** Audit and approve employer accounts before they can post openings.
* **Job Posting Approvals:** Quality check job postings and compensation details.
* **Department Analytics:** Department-wise hiring metrics, package distributions, and placement percentages.

### ⚙️ 4. Administrator Module
* **User & Role Management:** Activate, deactivate, create, and manage accounts across all 4 roles.
* **Academic Departments:** Configure branches (CSE, IT, ECE, ME) and semester structures.
* **System Audit Trail:** Immutable logging of critical user events (logins, status changes, job updates).
* **Platform Analytics & Health:** Real-time uptime monitoring, active session counts, and database health metrics.

---

## 🛠️ Technology Stack

| Layer | Technologies Used | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite, JavaScript ES6+ | High-performance Single Page Application |
| **Styling** | Tailwind CSS, Lucide React Icons | Modern SaaS UI, responsive dark sidebar & clean typography |
| **Routing** | React Router DOM v6 | Protected routes, role guards, and dynamic parameter routing |
| **Forms & State** | React Hook Form, Context API, Axios | Type-safe form validation and centralized authentication state |
| **Data Viz** | Recharts | Department analytics, placement donuts, and trend charts |
| **Backend** | Node.js, Express.js | Scalable REST API with modular controllers and middleware |
| **Database** | MongoDB, Mongoose ODM | Schema enforcement, ObjectId relationships, aggregation pipelines |
| **In-Memory DB** | `mongodb-memory-server` | Zero-configuration instant fallback when local MongoDB isn't running |
| **Authentication** | JWT (JSON Web Tokens), Bcrypt.js | Stateless authorization, password hashing, and token blacklisting |
| **Validation** | Zod Schema Validation | Strict runtime request body and parameter validation |
| **File Storage** | Multer | Multipart/form-data PDF resume uploads with mimetype validation |
| **DevOps** | Docker, Docker Compose | Multi-container production deployment configuration |

---

## 🏗️ System Architecture

```
campus-placement-portal/
├── backend/                        # Express.js REST API Server
│   ├── src/
│   │   ├── config/                 # DB connection, constants, auto-seeder
│   │   ├── controllers/            # Auth, Student, Recruiter, Job, Application, Interview
│   │   ├── middleware/             # JWT Protect, RBAC authorize, Multer, Error handlers
│   │   ├── models/                 # Mongoose schemas (User, Job, Company, Application, etc.)
│   │   ├── routes/                 # Express route definitions
│   │   ├── services/               # Eligibility service, Audit logger, Notification service
│   │   ├── utils/                  # Token generators, API response helpers, pagination
│   │   ├── validators/             # Zod input validation schemas
│   │   └── server.js               # Main HTTP server entry
│   └── package.json
│
├── frontend/                       # React 18 + Vite Web Application
│   ├── src/
│   │   ├── components/             # Reusable UI components (JobCard, Filters, Navbar, etc.)
│   │   ├── context/                # AuthContext, NotificationContext
│   │   ├── hooks/                  # useAuth, usePagination, useDebounce
│   │   ├── layouts/                # AuthLayout, StudentLayout, RecruiterLayout, AdminLayout
│   │   ├── pages/                  # Student, Recruiter, Placement, Admin, Auth views
│   │   ├── routes/                 # ProtectedRoute, RoleRoute, index router
│   │   ├── services/               # Axios API client integrations
│   │   └── utils/                  # Formatting helpers, date calculations, constants
│   ├── vite.config.js              # Vite bundler & reverse proxy configuration
│   └── tailwind.config.js          # Tailwind CSS styling design tokens
│
├── docker-compose.yml              # Multi-container orchestration
├── start-portal.bat                # 1-Click Windows execution script
├── start-portal.ps1                # PowerShell automation runner
└── README.md                       # Comprehensive documentation
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v18.x or v20.x recommended)
- **npm** (v9.x or higher)
- *Optional:* MongoDB locally installed (if not installed, the server automatically starts an in-memory database zero-config fallback!)

---

### Option A: 1-Click Launch (Recommended for Windows)

Simply double-click the included batch file in the project root:
```cmd
start-portal.bat
```
*This automatically launches the backend API, frontend dev server, seeds default demo data, and opens `http://localhost:5173` in your default browser.*

---

### Option B: Manual Setup

#### 1. Clone & Navigate to Repository
```bash
git clone https://github.com/your-username/campus-placement-portal.git
cd campus-placement-portal
```

#### 2. Start Backend Server
```bash
cd backend
npm install
npm run dev
```
*Backend runs internally on `http://localhost:5000`.*

#### 3. Start Frontend Client (in a separate terminal)
```bash
cd frontend
npm install
npm run dev
```
*Frontend launches on `http://localhost:5173`.*

#### 4. Open in Browser
Open **[http://localhost:5173](http://localhost:5173)** to access the unified platform.

---

## 👥 Pre-Configured Demo Accounts

For instant evaluation, the portal comes pre-seeded with 4 role-specific test accounts. You can either use these credentials or click the **1-Click Demo Buttons** located directly on the login screen:

| Role | Email | Password | Primary Capabilities |
| :--- | :--- | :--- | :--- |
| 👨‍🎓 **Student** | `rahul.student@test.com` | `Test@1234` | Browse 25+ jobs, apply, check eligibility, manage profile |
| 🏢 **Recruiter** | `priya.recruiter@google.com` | `Test@1234` | Post vacancies, review applicants, schedule interviews |
| 🏛️ **Placement Officer** | `officer@campus.edu` | `Officer@1234` | Verify employers, approve job posts, placement reports |
| ⚡ **Administrator** | `admin@campus.edu` | `Admin@1234` | Complete platform governance, audit logs, user control |

---

## 📡 REST API Endpoints

### Authentication & Profiles
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new Student or Recruiter |
| `POST` | `/api/auth/login` | Public | Authenticate user & issue JWT tokens |
| `GET` | `/api/auth/me` | Private | Retrieve current user profile and role |
| `POST` | `/api/auth/logout` | Private | Blacklist current access token and clear cookies |

### Job Management
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/jobs` | Private | Query jobs with search, company, salary, & work mode filters |
| `GET` | `/api/jobs/:id` | Private | Get single job details with company and eligibility criteria |
| `POST` | `/api/jobs` | Recruiter/Admin | Post a new job or internship requisition |
| `PUT` | `/api/jobs/:id` | Recruiter/Admin | Update job requisition details |
| `PATCH`| `/api/jobs/:id/approve` | Officer/Admin | Approve pending job posting |

### Applications & Tracking
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/applications` | Student | Submit application (validates eligibility & blocks duplicates) |
| `GET` | `/api/applications/my` | Student | List logged-in student's applications and statuses |
| `GET` | `/api/applications/:id` | Private | View specific application timeline and candidate data |
| `PATCH`| `/api/applications/:id/status` | Recruiter/Admin | Transition application status (`Shortlisted`, `Rejected`, etc.) |
| `PATCH`| `/api/applications/:id/withdraw` | Student | Withdraw an active application |

### Student Workspace
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/students/profile` | Student | Fetch candidate profile (CGPA, skills, branch) |
| `PUT` | `/api/students/profile` | Student | Update candidate academic details and links |
| `POST` | `/api/students/resume` | Student | Upload candidate PDF resume via Multer |
| `GET` | `/api/students/bookmarks` | Student | Fetch bookmarked saved job opportunities |
| `POST` | `/api/students/bookmarks/:jobId` | Student | Save a job to student bookmarks |
| `DELETE`| `/api/students/bookmarks/:jobId` | Student | Remove a job from bookmarks |
| `GET` | `/api/students/interviews` | Student | Fetch scheduled technical/HR interviews |

---

## 🔒 Security Best Practices Implemented

- **Password Hashing:** Passwords hashed with `bcryptjs` using a salt work factor of 10.
- **Stateless Authorization:** Token-based security with JWT expiration and refresh token rotation.
- **Server-Side Role Guarding:** Express middleware enforces permissions on every API route; UI button hiding is never solely relied upon.
- **Input Sanitization & Validation:** Strict Zod schemas guard against injection, payload tampering, and schema violations.
- **Upload Restrictions:** Multer configuration restricts resume uploads strictly to `.pdf` format with a 5MB size limit.
- **HTTP Headers:** Protected with `helmet` for secure HTTP headers, `cors` whitelisting, and API rate-limiting via `express-rate-limit`.

---

## 🧪 Testing

```bash
# Run backend integration tests
cd backend
npm test

# Run frontend build & lint checks
cd frontend
npm run build
npm run lint
```

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute for educational, college portfolio, and commercial purposes.

---

<div align="center">

**Built with passion for B.Tech Computer Science Engineering portfolios & campus recruitment modernization.**

*If you found this project helpful, don't forget to give it a ⭐ on GitHub!*

</div>
