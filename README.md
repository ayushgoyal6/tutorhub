# 🎓 TutorHub - Connect. Learn. Teach.

**A simple platform where students find great teachers and teachers manage their classes.**

Think of it as an Uber for tutoring - students browse available courses, teachers manage their schedules, and the platform handles all the logistics.

**Status: ✅ Ready to Use - Phase 1 Complete**

---

## 🎯 What is TutorHub?

TutorHub is a straightforward platform where:
- **Students** can find and join tutoring classes
- **Teachers** can create and manage their courses  
- **Everyone** can connect for online learning

### 👥 Who Should Use TutorHub?

**Perfect for:**
- Individual tutors looking for students
- Students seeking personalized learning
- Small tutoring centers
- Subject matter experts

**Not ideal for:**
- Large institutions (needs more features)
- Complex scheduling systems
- Video streaming (coming in Phase 2)

---

## 👥 How It Works

```
Student → Browse Courses → Request Enrollment → Join Class
Teacher → Create Course → Set Schedule → Approve Students
```

---

## ✨ What You Can Do

### For Students 👨‍🎓
- 🔍 Find teachers for any subject
- 📚 Browse available courses
- ✅ Request to join classes
- 📅 Track your learning schedule

### For Teachers 👨‍🏫
- 🎓 Create your courses
- 👥 Manage student enrollments
- 💰 Set your course fees
- 📊 Track your teaching schedule

### For Admins 👨‍💼
- 👀 Monitor platform activity
- 👥 Manage all users
- 📈 View platform statistics

---

## 🚀 Try TutorHub in 5 Minutes

### For Testing (No Setup Required)
- **Student Login**: student@example.com / password123
- **Teacher Login**: teacher@example.com / password123

### For Development

**Requirements**
- Node.js v16+ and npm
- MySQL 5.7+
- Modern web browser

**Installation**

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
mysql -u root -p < database.sql
npm start
# Server running on http://localhost:3000
```

**Frontend:**
```bash
cd frontend
npm install
npm start
# App running on http://localhost:4200
```

**Test the App**
1. Visit http://localhost:4200
2. Sign up as a Student
3. Browse courses and request enrollment
4. Sign up as a Teacher in another browser
5. Create a course and manage requests

---

## 📱 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Angular 19, TypeScript |
| **Backend** | Node.js, Express.js |
| **Database** | MySQL |
| **Authentication** | JWT + Bcrypt |

---

## � Project Structure

```
TutorHub/
├── backend/                          # Node.js + Express API
│   ├── src/                          # API source code
│   ├── database.sql                  # Database setup
│   └── README.md                     # Backend details
│
├── frontend/                         # Angular 19 frontend
│   ├── src/                          # App source code
│   └── README.md                     # Frontend details
│
├── API_DOCUMENTATION.md              # Complete API reference
├── RUN_PROJECT.md                    # Detailed setup guide
└── README.md                         # This file
```

---

## 🔌 Quick API Overview

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Main Features
- `GET /api/student/courses` - Browse all courses
- `POST /api/student/enroll` - Request enrollment
- `POST /api/teacher/courses` - Create course
- `PUT /api/teacher/enrollment-requests/:id` - Approve/reject students

**Complete API documentation:** [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## 🛠️ Development & Deployment

### Build for Production
```bash
# Frontend
cd frontend
npm run build

# Backend (on server)
npm start
```

### Hosting Options
- **Frontend**: Vercel, Netlify, AWS S3
- **Backend**: AWS EC2, Heroku, DigitalOcean
- **Database**: AWS RDS, DigitalOcean Managed Databases

---

## � Need Help?

### Quick Links
- **Setup Guide**: [RUN_PROJECT.md](RUN_PROJECT.md)
- **API Reference**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Backend Details**: [backend/README.md](backend/README.md)
- **Frontend Details**: [frontend/README.md](frontend/README.md)

### Common Issues
- **Backend won't start?** Check MySQL connection and .env file
- **Frontend errors?** Ensure backend is running on port 3000
- **Database issues?** Re-run: `mysql -u root -p < backend/database.sql`

---

## 🎉 Summary

**TutorHub is ready to use with:**
- ✅ Complete student-teacher workflow
- ✅ Secure authentication system
- ✅ Modern, responsive interface
- ✅ Production-ready code
- ✅ Clear documentation

**Everything you need to start tutoring online!**

---

## 📄 License

ISC

---

**Last Updated**: February 2025  
**Version**: 1.0.0  
**Status**: ✅ Ready for Production

**Happy Teaching & Learning! 🚀**
