# LearnSphere – Online Learning Management Portal

A MERN Stack-based Online Learning Management Portal that connects students, instructors, and administrators through a single platform.

## 🚀 Technologies Used

- **Frontend:** React.js, JavaScript, HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT and bcrypt.js
- **API Integration:** Axios

## ✨ Features

### Student
- Register and log in securely.
- Browse approved courses.
- Enroll in courses.
- Access course lessons.
- Track learning progress.

### Instructor
- Log in as an instructor.
- Create and manage courses.
- Add multiple lessons to courses.
- Submit courses for admin approval.

### Administrator
- View dashboard statistics.
- Manage registered users.
- View all submitted courses.
- Approve or reject courses.

## 📁 Project Structure

```text
LearnSphere/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/obulisridharan/LearnSphere.git
cd LearnSphere
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure your MongoDB connection and JWT secret.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🎯 Project Objective

The objective of LearnSphere is to provide an online platform where students can learn through courses, instructors can manage learning content, and administrators can manage users and approve courses.

## 👨‍💻 Developer

**Obulisridharan**

GitHub: https://github.com/obulisridharan

---

*Developed as a MERN Stack project.*


## 📸 Application Screenshots

### Home Page
![Home Page](screenshots/Home%20page.png)

### Admin Dashboard
![Admin Dashboard](screenshots/Admin%20page.png)

### Student Dashboard
![Student Dashboard](screenshots/Student%20Dashboard.png)

### Student Courses
![Student Courses](screenshots/Student%20page.png)

### Instructor Dashboard
![Instructor Dashboard](screenshots/Instructor%20page.png)

### Course Creation
![Course Creation](screenshots/course%20creation%20page.png)

### Course Learning
![Course Learning](screenshots/course%20page.png)