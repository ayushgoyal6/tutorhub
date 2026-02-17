# TutorHub API Documentation

Complete API reference for the TutorHub backend.

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

---

## 🔐 Authentication Endpoints

### 1. Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200)**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "phone": "1234567890"
  }
}
```

**Error Response (401)**
```json
{
  "success": false,
  "message": "Invalid password"
}
```

---

### 2. Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "password123",
  "role": "teacher",
  "phone": "9876543210"
}
```

**Success Response (201)**
```json
{
  "success": true,
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "teacher",
    "phone": "9876543210"
  }
}
```

---

### 3. Get User
```http
GET /auth/:id
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "phone": "1234567890",
    "profile_pic": null,
    "created_at": "2024-01-29T10:30:00Z"
  }
}
```

---

### 4. Update User
```http
PUT /auth/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "5555555555",
  "profile_pic": "https://example.com/pic.jpg"
}
```

**Success Response (200)**
```json
{
  "success": true,
  "message": "User updated successfully"
}
```

---

### 5. Delete User
```http
DELETE /auth/:id
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## 👨‍🏫 Teacher Endpoints

### 1. Get Teacher Profile
```http
GET /teacher/profile
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "profile": {
    "id": 1,
    "user_id": 2,
    "qualification": "Bachelor's in Computer Science",
    "experience_years": 5,
    "bio": "Passionate about teaching programming",
    "specializations": "Web Development, Python",
    "hourly_rate": 500.00,
    "is_verified": false,
    "created_at": "2024-01-29T10:30:00Z"
  }
}
```

---

### 2. Update Teacher Profile
```http
PUT /teacher/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "qualification": "Master's in Computer Science",
  "experience_years": 6,
  "bio": "Expert in full-stack development",
  "specializations": "Web Development, Node.js, React",
  "hourly_rate": 600.00
}
```

**Success Response (200)**
```json
{
  "success": true,
  "message": "Teacher profile created successfully",
  "profileId": 1
}
```

---

### 3. Get Teacher's Courses
```http
GET /teacher/courses
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "courses": [
    {
      "id": 1,
      "teacher_id": 2,
      "subject": "JavaScript Basics",
      "description": "Learn JavaScript from scratch",
      "fee": 1999.00,
      "mode": "online",
      "start_date": "2024-02-01",
      "end_date": "2024-03-01",
      "max_students": 30,
      "created_at": "2024-01-29T10:30:00Z"
    }
  ]
}
```

---

### 4. Create Course
```http
POST /teacher/courses
Authorization: Bearer <token>
Content-Type: application/json

{
  "subject": "React Advanced",
  "description": "Advanced React patterns and best practices",
  "fee": 2499.00,
  "mode": "online",
  "start_date": "2024-02-15",
  "end_date": "2024-04-15",
  "max_students": 20
}
```

**Success Response (201)**
```json
{
  "success": true,
  "message": "Course created successfully",
  "courseId": 2
}
```

---

### 5. Update Course
```http
PUT /teacher/courses/:courseId
Authorization: Bearer <token>
Content-Type: application/json

{
  "subject": "React Advanced",
  "description": "Updated description",
  "fee": 2999.00,
  "mode": "hybrid",
  "start_date": "2024-02-15",
  "end_date": "2024-04-15",
  "max_students": 25
}
```

---

### 6. Delete Course
```http
DELETE /teacher/courses/:courseId
Authorization: Bearer <token>
```

---

### 7. Add Course Schedule
```http
POST /teacher/courses/:courseId/schedule
Authorization: Bearer <token>
Content-Type: application/json

{
  "day": "Monday",
  "start_time": "10:00:00",
  "end_time": "11:30:00"
}
```

**Success Response (201)**
```json
{
  "success": true,
  "message": "Schedule added successfully",
  "scheduleId": 1
}
```

---

### 8. Get Enrollment Requests
```http
GET /teacher/enrollment-requests
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "requests": [
    {
      "id": 1,
      "student_id": 3,
      "course_id": 1,
      "status": "pending",
      "request_date": "2024-01-29T14:20:00Z",
      "student_name": "John Doe",
      "email": "john@example.com",
      "subject": "JavaScript Basics"
    }
  ]
}
```

---

### 9. Handle Enrollment Request
```http
PUT /teacher/enrollment-requests/:requestId
Authorization: Bearer <token>
Content-Type: application/json

{
  "action": "approve"
}
```

**Parameters**
- `action` - "approve" or "reject"

---

### 10. Get Enrolled Students
```http
GET /teacher/courses/:courseId/students
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "students": [
    {
      "id": 3,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "enrolled_at": "2024-01-29T14:25:00Z"
    }
  ]
}
```

---

## 👨‍🎓 Student Endpoints

### 1. Get All Courses
```http
GET /student/courses
```

**Success Response (200)**
```json
{
  "success": true,
  "courses": [
    {
      "id": 1,
      "teacher_id": 2,
      "subject": "JavaScript Basics",
      "description": "Learn JavaScript from scratch",
      "fee": 1999.00,
      "mode": "online",
      "teacher_name": "Jane Smith",
      "enrolled_count": 5
    }
  ]
}
```

---

### 2. Get Course Details
```http
GET /student/courses/:courseId
```

**Success Response (200)**
```json
{
  "success": true,
  "course": {
    "id": 1,
    "teacher_id": 2,
    "subject": "JavaScript Basics",
    "description": "Learn JavaScript from scratch",
    "fee": 1999.00,
    "mode": "online",
    "start_date": "2024-02-01",
    "end_date": "2024-03-01",
    "teacher_name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "9876543210",
    "qualification": "Master's in CS",
    "bio": "Expert teacher",
    "specializations": "Web Development",
    "schedules": [
      {
        "day": "Monday",
        "start_time": "10:00:00",
        "end_time": "11:30:00"
      }
    ]
  }
}
```

---

### 3. Search Courses
```http
GET /student/courses/search?query=javascript
```

**Success Response (200)**
```json
{
  "success": true,
  "courses": [
    {
      "id": 1,
      "subject": "JavaScript Basics",
      "teacher_name": "Jane Smith"
    }
  ]
}
```

---

### 4. Get All Teachers
```http
GET /student/teachers
```

**Success Response (200)**
```json
{
  "success": true,
  "teachers": [
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "phone": "9876543210",
      "qualification": "Master's in Computer Science",
      "bio": "Expert in full-stack development",
      "specializations": "Web Development",
      "hourly_rate": 600.00,
      "is_verified": true
    }
  ]
}
```

---

### 5. Get Teacher Details
```http
GET /student/teachers/:teacherId
```

**Success Response (200)**
```json
{
  "success": true,
  "teacher": {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "qualification": "Master's in CS",
    "bio": "Expert teacher",
    "specializations": "Web Development",
    "hourly_rate": 600.00,
    "is_verified": true,
    "courses": [
      {
        "id": 1,
        "subject": "JavaScript Basics",
        "fee": 1999.00
      }
    ]
  }
}
```

---

### 6. Request Enrollment
```http
POST /student/enroll
Authorization: Bearer <token>
Content-Type: application/json

{
  "courseId": 1
}
```

**Success Response (201)**
```json
{
  "success": true,
  "message": "Enrollment request sent successfully",
  "requestId": 1
}
```

---

### 7. Get My Requests
```http
GET /student/my-requests
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "requests": [
    {
      "id": 1,
      "student_id": 3,
      "course_id": 1,
      "status": "pending",
      "request_date": "2024-01-29T14:20:00Z",
      "subject": "JavaScript Basics",
      "teacher_name": "Jane Smith"
    }
  ]
}
```

---

### 8. Get My Enrollments
```http
GET /student/my-enrollments
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "courses": [
    {
      "id": 1,
      "subject": "JavaScript Basics",
      "description": "Learn JavaScript from scratch",
      "fee": 1999.00,
      "mode": "online",
      "teacher_name": "Jane Smith",
      "enrolled_at": "2024-01-29T14:25:00Z"
    }
  ]
}
```

---

### 9. Cancel Request
```http
DELETE /student/requests/:requestId
Authorization: Bearer <token>
```

**Success Response (200)**
```json
{
  "success": true,
  "message": "Request cancelled successfully"
}
```

---

## 📚 Course Endpoints

### 1. Get All Courses
```http
GET /courses
```

**Success Response (200)**
```json
{
  "success": true,
  "courses": [
    {
      "id": 1,
      "teacher_id": 2,
      "subject": "JavaScript Basics",
      "fee": 1999.00,
      "mode": "online",
      "teacher_name": "Jane Smith",
      "enrolled_count": 5
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Unauthorized - No token provided"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error message"
}
```

---

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Get Courses (with auth)
```bash
curl -X GET http://localhost:3000/api/student/courses \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Rate Limiting
Currently no rate limiting. Consider adding in production.

## Pagination
Currently no pagination. Consider adding for large datasets.

## Versioning
Current version: v1 (implicit)
