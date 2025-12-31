# NexusTask - Scalable Web App with Authentication & Dashboard

NexusTask is a modern, scalable MERN stack application designed for efficient task management. It features a robust authentication system, a protected dashboard, and a premium "glassmorphism" UI built with TailwindCSS.

![Project Status](https://img.shields.io/badge/Status-Completed-success)
![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue)

## 🚀 Features

### ✅ Core Features
- **Secure Authentication**: User signup and login utilizing **JWT (JSON Web Tokens)** and **bcrypt** for password hashing.
- **Protected Routes**: Dashboard access is strictly restricted to authenticated users via middleware.
- **Task Management CRUD**:
  - **Create**: Add new tasks with titles and descriptions.
  - **Read**: View a list of your tasks, filtered by status.
  - **Update**: Toggle task completion status with a single click.
  - **Delete**: Remove tasks with a secure confirmation dialog.

### 🎨 UI/UX & Design
- **Modern Aesthetic**: Dark-themed UI with glassmorphism effects, smooth gradients, and transitions.
- **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices using **TailwindCSS**.
- **Interactive Feedback**: Real-time toast notifications (using `react-hot-toast`) for all user actions (success/error).
- **Custom Alert Dialogs**: Replaced browser Native Alerts with custom-styled confirmation modals.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
|-----------|------------|-------------|
| **Frontend** | React (Vite) | Fast, modern frontend library. |
| **Styling** | TailwindCSS | Utility-first CSS framework for rapid UI development. |
| **Backend** | Node.js + Express | Scalable server-side runtime and framework. |
| **Database** | MongoDB | NoSQL database for flexible data storage. |
| **Auth** | JWT + bcryptjs | Industry-standard security for stateless authentication. |
| **Notifications** | React Hot Toast | Beautiful, animated toast notifications. |

---

## ⚙️ Setup & Installation

Follow these steps to run the project locally.

### 1. Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally or a Cloud Atlas URI)

### 2. Backend Setup
The backend handles API requests, database connections, and authentication.

```bash
# Navigate to the server directory
cd server

# Install dependencies
npm install

# Configure Environment Variables
# Create a .env file in the server directory (if not present) and add:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/internshala_task
JWT_SECRET=supersecretkey123

# Start the server
npm run dev
```
*The server will start on `http://localhost:5000` and connect to MongoDB.*

### 3. Frontend Setup
The frontend is a Vite + React application.

```bash
# Open a new terminal and navigate to the client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```
*The application will run on `http://localhost:5173`.*

---

## 📂 Project Structure

```
NewTask/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # Reusable components (Navbar, etc.)
│   │   ├── context/        # Context API for Global Auth State
│   │   ├── pages/          # Application Pages (Login, Register, Dashboard)
│   │   ├── App.jsx         # Main App Component
│   │   └── index.css       # Tailwind Imports & Global Styles
│   └── ...
│
├── server/                 # Backend (Node.js + Express)
│   ├── controllers/        # Logic for route handling
│   ├── middleware/         # Auth protection middleware
│   ├── models/             # Mongoose Schemas (User, Task)
│   ├── routes/             # API Routes
│   ├── server.js           # Entry point
│   └── .env                # Environment variables
│
└── README.md               # Project Documentation
```

## 🔐 Security Highlights
- **Input Validation**: Standard HTML5 validation + React state handling.
- **Hash-Based Storage**: Passwords are never stored in plain text; they are hashed before saving.
- **Token verification**: API endpoints verify JWT signature before processing requests.
- **CORS Protection**: Configured to ensure secure communication between client and server.

## 📝 API Documentation (Brief)

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | `/api/auth/signup` | Register a new user | No |
| POST | `/api/auth/login` | Login user & get token | No |
| GET | `/api/tasks` | Get all tasks for logged user | **Yes** |
| POST | `/api/tasks` | Create a new task | **Yes** |
| PUT | `/api/tasks/:id` | Update task status | **Yes** |
| DELETE | `/api/tasks/:id` | Delete a task | **Yes** |

---

## 👨‍💻 Developer
**Mathiyarasan P** - *Full Stack Developer Intern Candidate*
