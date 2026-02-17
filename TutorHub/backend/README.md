# TutorHub Backend API

**RESTful API server for the TutorHub tutoring platform.**

Built with Node.js, Express, and MySQL to handle authentication, course management, and user operations.

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn

### Installation

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Setup environment:**
```bash
cp .env.example .env
```

4. **Configure your `.env` file:**
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=tutor_hub
JWT_SECRET_KEY=your_super_secret_key_here_change_this
```

5. **Initialize database:**
```bash
mysql -u root -p < database.sql
```

6. **Start the server:**
```bash
npm start
```

**API will be available at:** `http://localhost:3000`

---

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for secure authentication.

### Login Example
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### Protected Routes
Include the JWT token in the Authorization header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📚 Main API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `GET /api/auth/:id` - Get user profile (protected)
- `PUT /api/auth/:id` - Update user (protected)

### Student Operations
- `GET /api/student/courses` - Browse all courses (public)
- `GET /api/student/courses/search?query=...` - Search courses (public)
- `POST /api/student/enroll` - Request enrollment (protected)
- `GET /api/student/my-requests` - Get my requests (protected)

### Teacher Operations
- `GET /api/teacher/profile` - Get teacher profile (protected)
- `PUT /api/teacher/profile` - Update profile (protected)
- `POST /api/teacher/courses` - Create course (protected)
- `GET /api/teacher/enrollment-requests` - Get requests (protected)
- `PUT /api/teacher/enrollment-requests/:id` - Approve/reject (protected)

### General
- `GET /api/courses` - Get all courses (public)

**Complete API documentation:** [API_DOCUMENTATION.md](../API_DOCUMENTATION.md)

---

## 🗄️ Database Overview

The database uses 6 main tables:

1. **users** - All user accounts (students, teachers, admins)
2. **teacher_profiles** - Additional teacher information
3. **courses** - Tutoring courses and classes
4. **course_schedules** - Class timing information
5. **course_requests** - Student enrollment requests
6. **course_enrollments** - Confirmed enrollments

**Complete schema:** See `database.sql` file

---

## 🔒 Security Features

- ✅ **Password Hashing** - Bcrypt with salt rounds
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Protected Routes** - Middleware for access control
- ✅ **Input Validation** - Comprehensive validation on all inputs
- ✅ **CORS Enabled** - Cross-origin request support
- ✅ **Error Handling** - Proper error responses

---

## � Project Structure

```
backend/
├── src/
│ ├── app.js              # Express app configuration
│ ├── server.js           # Server entry point
│ ├── config/
│ │ └── db.js            # Database connection
│ ├── routes/            # API route definitions
│ ├── controllers/       # Request handlers
│ ├── services/          # Business logic
│ └── middleware/        # Auth & validation middleware
├── database.sql         # Database schema
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

---

## 🛠️ Development

### Running in Development
```bash
npm start
```
The server will automatically restart on file changes.

### Environment Variables
```
PORT=3000                          # Server port
DB_HOST=localhost                  # Database host
DB_USER=root                       # Database user
DB_PASSWORD=yourpassword           # Database password
DB_NAME=tutor_hub                  # Database name
JWT_SECRET_KEY=your_secret_key     # JWT signing key
```

---

## 📦 Dependencies

**Core Dependencies:**
- **express** - Web framework
- **mysql2** - MySQL database client
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables
- **cors** - Cross-origin resource sharing

**Development Dependencies:**
- **nodemon** - Auto-restart development server

---

## 🚀 Production Deployment

1. Set environment variables on your server
2. Install dependencies: `npm install --production`
3. Run database initialization
4. Start server: `npm start`

---

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

## 📄 License

ISC