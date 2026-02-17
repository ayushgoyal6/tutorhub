# 🚀 How to Run TutorHub Project

Complete step-by-step guide to get the TutorHub application running on your computer.

---

## 📋 Prerequisites

Before starting, ensure you have these installed:

### Required Software
- **Node.js v16+** - Download from https://nodejs.org/
  - Check: `node --version` and `npm --version`
  
- **MySQL 5.7+** - Download from https://www.mysql.com/downloads/mysql/
  - Check: `mysql --version`
  - MySQL should be running as a service

---

## 🎯 Step-by-Step Installation

### Step 1: Open Terminal/Command Prompt

1. Press `Windows + R`
2. Type `cmd` and press Enter
3. Or open PowerShell as Administrator

### Step 2: Navigate to Project Directory

```bash
cd "C:\Users\dell\OneDrive\Desktop\ubitech\Tutor Hub Project\TutorHub"
```

---

## 🔧 Backend Setup

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

**This will install:**
- Express.js (web framework)
- MySQL2 (database connector)
- Bcrypt (password hashing)
- JWT (authentication)
- CORS (cross-origin requests)
- dotenv (environment variables)

### Step 2: Create Environment File

```bash
copy .env.example .env
```

Or manually create a file `backend/.env` with:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=tutor_hub
DB_PORT=3306

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET_KEY=your_secret_key_here
```

**Important:** Replace `your_mysql_password` with your actual MySQL password!

### Step 3: Initialize Database

**IMPORTANT:** Use **Command Prompt (cmd.exe)** or the PowerShell command below (not regular PowerShell redirection)

#### Option A: Command Prompt (Recommended) ✅
```bash
cd "C:\Users\dell\OneDrive\Desktop\ubitech\Tutor Hub Project\TutorHub\backend"
mysql -u root -p < database.sql
# When prompted, enter your MySQL root password
```

#### Option B: PowerShell (if you prefer PowerShell)
```powershell
cd "C:\Users\dell\OneDrive\Desktop\ubitech\Tutor Hub Project\TutorHub\backend"
Get-Content database.sql | mysql -u root -p
# When prompted, enter your MySQL root password
```

**Note:** PowerShell doesn't support `<` redirection like cmd.exe, so use the `Get-Content | pipe` method instead.

This creates:
- `tutor_hub` database
- 6 tables (users, courses, schedules, etc.)
- Indexes for performance

### Step 4: Start Backend Server

Make sure you're in the `backend` directory:

```bash
npm start
```

**Expected Output:**
```
Server is running on http://localhost:3000
Database connected successfully
```

✅ **Backend is now running!** Keep this terminal open.

---

## 🎨 Frontend Setup

### Step 1: Open New Terminal

Open a new terminal/command prompt window (keep the backend terminal open)

### Step 2: Navigate to Frontend Directory

```bash
cd "C:\Users\dell\OneDrive\Desktop\ubitech\Tutor Hub Project\TutorHub\frontend"
```

### Step 3: Install Frontend Dependencies

```bash
npm install
```

**This will install:**
- Angular 19 (framework)
- TypeScript (language)
- RxJS (reactive programming)
- Bootstrap (styling utilities)

### Step 4: Start Frontend Server

```bash
npm start
```

**Expected Output:**
```
✔ Compiled successfully.
Application running on http://localhost:4200
```

---

## ✅ Verify Everything Works

### Check Backend (Terminal 1)
- Should show: "Server is running on http://localhost:3000"
- Should show: "Database connected successfully"

### Check Frontend (Terminal 2)
- Should show: "Compiled successfully"
- Should show: "Application running on http://localhost:4200"

### Test in Browser
1. Open: **http://localhost:4200**
2. You should see the TutorHub login page
3. All components should load (no console errors)

---

## 🧪 Testing the Application

### Test User Accounts

Use these accounts for testing:

#### Student Account
```
Email: student@example.com
Password: password123
Role: Student
```

#### Teacher Account
```
Email: teacher@example.com
Password: password123
Role: Teacher
```

### Test Scenarios

#### 1️⃣ Student Flow
1. Go to http://localhost:4200
2. Click "Sign up here"
3. Fill in details:
   - Name: Your Name (letters only)
   - Email: your@email.com
   - Phone: +1234567890 (optional)
   - Role: Student
   - Password: password123 (min 6 chars)
4. Click Sign up
5. You'll be redirected to student dashboard
6. **Browse Courses** - See all available courses
7. **Search** - Search for specific courses
8. **Teachers** - View all teachers
9. **My Requests** - Track enrollment requests
10. **My Enrollments** - View enrolled courses

#### 2️⃣ Teacher Flow
1. Create a new account with role: Teacher
2. Go to teacher dashboard
3. Create a course:
   - Subject: Mathematics (letters only)
   - Fee: 500 (numbers only)
   - Mode: Online/Offline/Hybrid
   - Description: Detailed course info
4. Add course schedule:
   - Day: Monday-Sunday
   - Time: 14:30 format (24-hour)
5. View enrollment requests from students
6. Approve/Reject student requests

#### 3️⃣ Validation Testing
Test each validation by trying to enter invalid data:

- **Name field**: Try entering numbers or special characters - should be rejected
- **Email field**: Try "notanemail" - should show invalid email
- **Phone field**: Try letters - should be rejected
- **Password field**: Try less than 6 characters - should warn
- **Fee field**: Try entering text - should accept only numbers
- **Max length**: Try exceeding field limits - should prevent

---

## 🔐 Validation Rules

### Frontend Validations

| Field | Rules |
|-------|-------|
| **Name** | Letters, spaces, hyphens, apostrophes only. Max 100 chars |
| **Email** | Valid email format (user@domain.com). Max 100 chars |
| **Phone** | Numbers, +, -, (), spaces only. Max 20 chars |
| **Password** | Min 6 chars, Max 100 chars |
| **Subject** | Letters, numbers, spaces. Max 100 chars |
| **Fee** | Numbers only, up to 100,000 |
| **Experience** | Numbers only, 0-70 years |
| **Bio** | 10-1000 characters |
| **Description** | 5-1000 characters |

### Backend Validations

All validations are also checked on the server:
- Email format validation
- Password length checking
- Name character restrictions
- Phone number format
- Role authorization
- Unique email constraint
- Date validations
- Time format validation (HH:MM)

---

## ⚠️ Common Issues & Solutions

### Issue 1: "Cannot connect to MySQL"

**Error Message:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution:**
1. Start MySQL Service:
   - Windows: Services app → MySQL80 → Start
   - Or: `net start MySQL80` in Command Prompt (Admin)
2. Verify MySQL is running:
   ```bash
   mysql -u root -p
   # Enter your password
   # If it connects, MySQL is working
   ```

### Issue 2: "Port 3000 already in use"

**Error Message:**
```
Error: listen EADDRINUSE :::3000
```

**Solution:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or change port in .env
# PORT=3001
```

### Issue 3: "Port 4200 already in use"

**Error Message:**
```
Port 4200 is already in use
```

**Solution:**
```bash
# Kill the process or specify different port
npm start -- --port 4201
```

### Issue 4: "Module not found" errors

**Error Message:**
```
Cannot find module 'express'
```

**Solution:**
```bash
# Reinstall all dependencies
rm -rf node_modules
npm install
```

### Issue 5: "Database not found"

**Error Message:**
```
Unknown database 'tutor_hub'
```

**Solution:**
```bash
# Run the database script again
mysql -u root -p < backend/database.sql
# Enter your MySQL password
```

### Issue 6: "Invalid password for MySQL"

**Solution:**
1. Check your MySQL root password
2. Update it in `.env` file
3. Test connection:
   ```bash
   mysql -u root -p
   ```

### Issue 7: "Angular not found"

**Solution:**
```bash
# Reinstall Angular CLI
npm install -g @angular/cli@latest

# Then reinstall dependencies in frontend folder
cd frontend
npm install
```

---

## 📱 Browser Compatibility

✅ **Supported Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

❌ **Not Recommended:**
- Internet Explorer (deprecated)

---

## 🔄 Development Workflow

### Making Changes

#### Backend Changes
1. Edit files in `backend/src/`
2. Restart server: `npm start`
3. Changes take effect immediately

#### Frontend Changes
1. Edit files in `frontend/src/`
2. Save file
3. Angular auto-recompiles
4. Refresh browser (F5 or Ctrl+R)

### API Testing

Use cURL or Postman to test endpoints:

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@example.com","password":"password123"}'

# Get user profile (replace TOKEN with actual JWT)
curl -X GET http://localhost:3000/api/auth/1 \
  -H "Authorization: Bearer TOKEN"
```

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for all endpoints.

---

## 🛑 Stopping the Application

### Stop Backend (Terminal 1)
Press `Ctrl + C` and confirm with `Y`

### Stop Frontend (Terminal 2)
Press `Ctrl + C` and confirm with `Y`

---

## 🔄 Restarting

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start
```

---

## 📊 Monitoring

### Check Backend Logs
Watch Terminal 1 for:
- `Server is running on http://localhost:3000`
- Database connection messages
- API request logs
- Error messages

### Check Frontend Logs
Watch Terminal 2 for:
- Compilation status
- Angular warnings
- Browser console (F12 in browser)

### Browser Console (F12)
- Look for red errors
- Check for network request status
- Verify API responses

---

## 🚀 Production Deployment

### Frontend Build
```bash
cd frontend
npm run build
# Output in: dist/ folder
```

### Backend Production
```bash
cd backend
# Set NODE_ENV=production in .env
npm start
```

See [SETUP_GUIDE.md](../SETUP_GUIDE.md) for detailed deployment instructions.

---

## 💾 Database Backup

### Backup Database
```bash
mysqldump -u root -p tutor_hub > backup.sql
```

### Restore Database
```bash
mysql -u root -p tutor_hub < backup.sql
```

---

## 📞 Getting Help

### Check Logs
1. **Backend Terminal** - Watch for error messages
2. **Frontend Terminal** - Watch for compilation errors
3. **Browser Console** (F12) - Check for JavaScript errors

### Common Commands

```bash
# Check Node version
node --version

# Check MySQL version
mysql --version

# Check npm version
npm --version

# List running processes on port 3000
netstat -ano | findstr :3000

# Check if MySQL is running
mysql -u root -p -e "SELECT 1"
```

### Documentation
- Backend: [backend/README.md](../backend/README.md)
- Frontend: [frontend/README.md](../frontend/README.md)
- API: [API_DOCUMENTATION.md](../API_DOCUMENTATION.md)
- Setup: [SETUP_GUIDE.md](../SETUP_GUIDE.md)

---

## ✨ Quick Summary

```
1. Open backend directory
   cd backend
   npm install
   copy .env.example .env
   mysql -u root -p < database.sql
   npm start
   → Server running on http://localhost:3000

2. Open new terminal, navigate to frontend
   cd frontend
   npm install
   npm start
   → App running on http://localhost:4200

3. Open http://localhost:4200 in browser
4. Test with provided accounts or create new one
5. All validations are working!
```

---

## 🎉 You're All Set!

Your TutorHub application is now:
- ✅ Backend API running
- ✅ Frontend serving
- ✅ Database connected
- ✅ All validations active
- ✅ Ready to test

**Next:** Visit http://localhost:4200 and start using the application!

---

**Last Updated:** January 29, 2024  
**Version:** 1.0.0
