# TaskDash – Full Stack Task Management App

TaskDash is a small full-stack web application built as a practical assignment to demonstrate **authentication, protected dashboards, and CRUD operations** with a clean and professional UI.

The focus of this project is **frontend quality and UX**, supported by a minimal but secure backend.

---

## Features

### Authentication
- User signup & login
- Password hashing using bcrypt
- JWT-based authentication
- Protected dashboard routes

### Dashboard
- View logged-in user profile
- Create, update, and delete tasks
- Task status & priority management
- Search and filter tasks
- Loading, empty, and error states

### UI / UX
- Responsive design (mobile → desktop)
- Clean, modern layout using Tailwind CSS
- Client-side form validation
- Clear server-side error messages

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Zod (input validation)

---

##  Project Structure

taskdash/
├── backend/
│ ├── src/
│ │ ├── config/
│ │ ├── middleware/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── utils/
│ │ ├── app.js
│ │ └── server.js
│ └── .env
│
├── frontend/
│ ├── app/
│ ├── components/
│ ├── lib/
│ └── .env.local
│
└── README.md

