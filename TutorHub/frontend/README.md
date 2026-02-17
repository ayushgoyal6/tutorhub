# TutorHub Frontend

**Modern Angular 19 application for the TutorHub tutoring platform.**

Built with standalone components and Angular signals for a smooth, responsive user experience.

---

## 🎯 What Users Can Do

### Students 👨‍🎓
- 🔍 Browse and search for courses
- 👨‍🏫 View teacher profiles and qualifications
- ✅ Request enrollment in courses
- 📅 Track enrollment status and schedules
- 📚 View enrolled courses

### Teachers 👨‍🏫
- 🎓 Create and manage courses
- 📊 Set course fees and schedules
- 👥 Review and approve student requests
- 💼 Update professional profile
- 📈 Track enrolled students

### Admins 👨‍💼
- 👀 Monitor platform activity
- 👥 Manage all users
- 📈 View platform statistics

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm (v8+)
- Angular CLI (v19+)

### Installation

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm start
```

4. **Visit the app:**
```
http://localhost:4200
```

**Note:** Make sure the backend is running on `http://localhost:3000`

---

## 📱 App Navigation

```
/login          - User login
/signup         - New account registration
/home           - Landing page
/student        - Student dashboard
/teacher        - Teacher dashboard
/admin          - Admin dashboard
/settings       - Account settings
```

---

## 🎨 Key Features

### User Experience
- ✅ **Responsive Design** - Works on all devices
- ✅ **Modern UI** - Clean, intuitive interface
- ✅ **Real-time Updates** - Live data with Angular signals
- ✅ **Secure Authentication** - JWT-based login system
- ✅ **Role-based Access** - Different views for students/teachers/admins

### Technical Highlights
- ✅ **Angular 19** - Latest framework features
- ✅ **Standalone Components** - Modern architecture
- ✅ **TypeScript** - Type-safe development
- ✅ **Angular Signals** - Reactive state management
- ✅ **Modular Services** - Clean code organization

---

## 🗂️ Project Structure

```
frontend/
├── src/
│ ├── app/
│ │ ├── services/           # API and state management
│ │ ├── pages/             # Main application pages
│ │ ├── components/        # Reusable UI components
│ │ ├── app.routes.ts      # Application routing
│ │ └── app.config.ts      # App configuration
│ ├── styles.css           # Global styles
│ └── index.html           # Main HTML file
├── angular.json           # Angular CLI configuration
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

---

## 🔧 Development Commands

```bash
# Terminal 1 - Backend
# Run backend server
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint
```

---

## 🔐 Authentication Flow

1. **Login/Signup** - Users create accounts with role selection
2. **JWT Token** - Backend returns authentication token
3. **Secure Storage** - Token stored in localStorage
4. **Protected Routes** - Authentication checked before access
5. **Auto-logout** - Users logged out when token expires

---

## 📱 Responsive Design

The app is built mobile-first and works seamlessly on:
- 📱 **Mobile phones** (320px+)
- 📱 **Tablets** (768px+)
- 💻 **Desktops** (1024px+)

---

## 📚 Technologies Used

- **Angular 19** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **Angular Signals** - Reactive state management
- **CSS3** - Modern styling with responsive design
- **RxJS** - Reactive programming for API calls

---

## 📈 Production Build

```bash
cd frontend
npm run build
# Output in: dist/ folder
```

The production files are generated in the `dist/` directory, ready for deployment to any static hosting service.

---

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

## 📄 License

ISC
