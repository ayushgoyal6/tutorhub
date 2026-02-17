# ✅ Validation Reference Guide

Complete documentation of all validations implemented in the TutorHub application.

---

## 📌 Overview

All form inputs are validated at **both frontend and backend** for security and data integrity.

| Validation Level | Purpose | Location |
|------------------|---------|----------|
| **Frontend** | User feedback, prevent invalid submission | HTML5 + TypeScript |
| **Backend** | Security, data integrity, final check | Node.js Services |

---

## 🎯 Validation Rules by Field

### 👤 User Registration Fields

#### 1. **Full Name**

**Frontend Validation:**
```html
<input
  type="text"
  maxlength="100"
  pattern="[a-zA-Z\s'-]*"
  required
  title="Name can only contain letters, spaces, hyphens, and apostrophes"
/>
```

**Rules:**
- ✅ Required (cannot be empty)
- ✅ Letters only (A-Z, a-z)
- ✅ Can include: spaces, hyphens (-), apostrophes (')
- ❌ No numbers allowed
- ❌ No special characters (@#$%^&*)
- ✅ Maximum 100 characters
- ✅ Minimum 1 character

**Backend Validation:**
```javascript
const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    throw new Error('Name is required and cannot be empty');
  }
  if (name.length > 100) {
    throw new Error('Name must not exceed 100 characters');
  }
  if (/\d/.test(name)) {
    throw new Error('Name cannot contain numbers');
  }
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    throw new Error('Name can only contain letters, spaces, hyphens, and apostrophes');
  }
};
```

**Examples:**
- ✅ Valid: "John Doe", "Mary-Jane", "O'Brien"
- ❌ Invalid: "John123", "John@Doe", "123", "John_Doe"

---

#### 2. **Email Address**

**Frontend Validation:**
```html
<input
  type="email"
  maxlength="100"
  pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
  required
  title="Please enter a valid email address"
/>
```

**Rules:**
- ✅ Required (cannot be empty)
- ✅ Must contain @ symbol
- ✅ Must have domain name
- ✅ Must have TLD (.com, .org, etc.)
- ✅ No spaces allowed
- ✅ Maximum 100 characters
- ✅ Must be unique in database

**Backend Validation:**
```javascript
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    throw new Error('Invalid email format. Example: user@example.com');
  }
};

// Also checks for unique constraint
// UNIQUE KEY on users.email
```

**Examples:**
- ✅ Valid: "user@example.com", "john.doe@company.co.uk", "test123@domain.org"
- ❌ Invalid: "notanemail", "user@domain", "@example.com", "user name@example.com"

---

#### 3. **Phone Number** (Optional)

**Frontend Validation:**
```html
<input
  type="tel"
  maxlength="20"
  pattern="[\d+\-\s()]*"
  title="Phone number can only contain digits, +, -, spaces, and parentheses"
/>
```

**Rules:**
- ✅ Optional (can be left empty)
- ✅ Can contain: digits (0-9)
- ✅ Can contain: + sign (country code)
- ✅ Can contain: hyphens (-)
- ✅ Can contain: parentheses ()
- ✅ Can contain: spaces (formatting)
- ❌ No letters allowed
- ❌ No special characters except +, -, (), space
- ✅ Maximum 20 characters
- ✅ Must contain at least one digit (if provided)

**Backend Validation:**
```javascript
const validatePhone = (phone) => {
  if (!phone) return; // Optional
  if (phone.length > 20) {
    throw new Error('Phone number must not exceed 20 characters');
  }
  if (!/^[\d+\-\s()]+$/.test(phone)) {
    throw new Error('Phone number can only contain digits, +, -, spaces, and parentheses');
  }
  if (!/\d/.test(phone)) {
    throw new Error('Phone number must contain at least one digit');
  }
};
```

**Examples:**
- ✅ Valid: "+1234567890", "(123) 456-7890", "123-456-7890", "+1 (234) 567-8901"
- ❌ Invalid: "abc1234567", "+91abcd1234", "123abc7890"

---

#### 4. **Password**

**Frontend Validation:**
```html
<input
  type="password"
  minlength="6"
  maxlength="100"
  required
  title="Password must be at least 6 characters long"
/>
```

**Rules:**
- ✅ Required (cannot be empty)
- ✅ Minimum 6 characters
- ✅ Maximum 100 characters
- ✅ Can contain any characters
- ✅ Stored as bcrypt hash (never plain text)

**Backend Validation:**
```javascript
const validatePassword = (password) => {
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters long');
  }
  if (password.length > 100) {
    throw new Error('Password must not exceed 100 characters');
  }
};

// Hashed with bcrypt before storing
const hashedPassword = await bcrypt.hash(password, 10); // 10 salt rounds
```

**Examples:**
- ✅ Valid: "password123", "MyP@ssw0rd", "123456", "qwertyuiop"
- ❌ Invalid: "pass", "", "12345"

---

#### 5. **Role Selection**

**Frontend Validation:**
```html
<select name="role" required>
  <option value="student">Student</option>
  <option value="teacher">Teacher</option>
</select>
```

**Rules:**
- ✅ Required
- ✅ Only two options: "student" or "teacher"
- ❌ Cannot be empty
- ❌ Cannot be other values

**Backend Validation:**
```javascript
const validateRole = (role) => {
  const validRoles = ['student', 'teacher', 'admin'];
  if (!validRoles.includes(role)) {
    throw new Error('Invalid role. Must be student, teacher, or admin');
  }
};
```

---

### 📚 Course Fields

#### 1. **Subject Name**

**Rules:**
- ✅ Required
- ✅ Letters, numbers, spaces
- ✅ Minimum 2 characters
- ✅ Maximum 100 characters

**Backend Validation:**
```javascript
validateString(subject, 'Subject', 2, 100);
```

**Examples:**
- ✅ Valid: "Mathematics", "Biology 101", "Advanced Python"
- ❌ Invalid: "M", "Math@", ""

---

#### 2. **Course Fee**

**Rules:**
- ✅ Required
- ✅ Numbers only (decimal allowed)
- ✅ Minimum: 0
- ✅ Maximum: 100,000

**Backend Validation:**
```javascript
validateNumber(fee, 'Fee', 0, 100000);
```

**Examples:**
- ✅ Valid: "500", "999.99", "0"
- ❌ Invalid: "500ABC", "-100", "1000000"

---

#### 3. **Course Mode**

**Rules:**
- ✅ Required
- ✅ Only three options:
  - "online"
  - "offline"
  - "hybrid"

**Backend Validation:**
```javascript
const validModes = ['online', 'offline', 'hybrid'];
if (!validModes.includes(mode)) {
  throw new Error('Invalid mode. Must be online, offline, or hybrid');
}
```

---

#### 4. **Course Dates**

**Rules:**
- ✅ Optional (can be null)
- ✅ Valid date format required
- ✅ Start date must be before end date

**Backend Validation:**
```javascript
validateDate(start_date);
validateDate(end_date);
if (start_date && end_date && new Date(start_date) >= new Date(end_date)) {
  throw new Error('Start date must be before end date');
}
```

---

#### 5. **Max Students**

**Rules:**
- ✅ Optional
- ✅ Numbers only
- ✅ Minimum: 1
- ✅ Maximum: 500

**Backend Validation:**
```javascript
if (max_students) validateNumber(max_students, 'Max students', 1, 500);
```

---

### 🕐 Schedule Fields

#### 1. **Day of Week**

**Rules:**
- ✅ Required
- ✅ Valid days only:
  - Monday, Tuesday, Wednesday
  - Thursday, Friday, Saturday, Sunday

**Backend Validation:**
```javascript
const validDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
if (!validDays.includes(day)) {
  throw new Error('Invalid day. Must be a valid weekday');
}
```

---

#### 2. **Time (24-hour format)**

**Rules:**
- ✅ Required
- ✅ Format: HH:MM (24-hour)
- ✅ Hours: 00-23
- ✅ Minutes: 00-59

**Backend Validation:**
```javascript
const validateTimeFormat = (time) => {
  if (!time) throw new Error('Time is required');
  if (!/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(time)) {
    throw new Error('Invalid time format. Use HH:MM (24-hour format)');
  }
};
```

**Examples:**
- ✅ Valid: "09:30", "14:45", "23:59", "00:00"
- ❌ Invalid: "9:30", "14:60", "25:00", "14:45:30"

---

#### 3. **Time Range**

**Rules:**
- ✅ Start time must be before end time
- ✅ Both in HH:MM format

**Backend Validation:**
```javascript
if (start_time >= end_time) {
  throw new Error('Start time must be before end time');
}
```

**Examples:**
- ✅ Valid: Start 09:00, End 10:30
- ❌ Invalid: Start 10:30, End 09:00

---

### 👨‍🏫 Teacher Profile Fields

#### 1. **Qualification**

**Rules:**
- ✅ Optional
- ✅ Text, numbers, special characters allowed
- ✅ Minimum 2 characters (if provided)
- ✅ Maximum 255 characters

**Backend Validation:**
```javascript
if (qualification) validateString(qualification, 'Qualification', 2, 255);
```

---

#### 2. **Experience Years**

**Rules:**
- ✅ Optional
- ✅ Numbers only
- ✅ Minimum: 0
- ✅ Maximum: 70

**Backend Validation:**
```javascript
if (experience_years) validateNumber(experience_years, 'Experience years', 0, 70);
```

---

#### 3. **Bio/Description**

**Rules:**
- ✅ Optional
- ✅ Any text allowed
- ✅ Minimum: 10 characters (if provided)
- ✅ Maximum: 1000 characters

**Backend Validation:**
```javascript
if (bio) validateString(bio, 'Bio', 10, 1000);
```

---

#### 4. **Specializations**

**Rules:**
- ✅ Optional
- ✅ Any text allowed
- ✅ Minimum: 3 characters (if provided)
- ✅ Maximum: 500 characters

**Backend Validation:**
```javascript
if (specializations) validateString(specializations, 'Specializations', 3, 500);
```

---

#### 5. **Hourly Rate**

**Rules:**
- ✅ Optional
- ✅ Numbers only (decimal allowed)
- ✅ Minimum: 0
- ✅ Maximum: 10,000

**Backend Validation:**
```javascript
if (hourly_rate) validateNumber(hourly_rate, 'Hourly rate', 0, 10000);
```

---

## 🔒 Security Features

### Password Security
- **Hashing Algorithm**: Bcrypt with 10 salt rounds
- **Never Stored Plain Text**: Passwords are always hashed
- **Comparison**: Uses bcrypt.compare() for verification

```javascript
// Registration: Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// Login: Compare password
const isValid = await bcrypt.compare(inputPassword, storedHash);
```

### Email Uniqueness
- **Database Constraint**: UNIQUE KEY on users.email
- **Prevents Duplicates**: Only one account per email
- **Checked Both Frontend & Backend**

### Authentication
- **Token Type**: JWT (JSON Web Token)
- **Expiration**: 24 hours
- **Scheme**: Bearer token in Authorization header
- **Format**: `Authorization: Bearer <token>`

### SQL Injection Prevention
- **Parameterized Queries**: All queries use prepared statements
- **Example**:
  ```javascript
  // ✅ Safe - parameterized
  db.query("SELECT * FROM users WHERE email = ?", [email]);
  
  // ❌ Unsafe - string concatenation
  db.query("SELECT * FROM users WHERE email = '" + email + "'");
  ```

---

## 🧪 Testing Validations

### Manual Testing Checklist

**Frontend Validations:**
- [ ] Try entering numbers in name field
- [ ] Try submitting form with invalid email
- [ ] Try entering letters in phone field
- [ ] Try short password (< 6 chars)
- [ ] Try exceeding maxlength on fields
- [ ] Try special characters in name field
- [ ] Try non-numeric fee value
- [ ] Try invalid time format

**Backend Validations:**
- [ ] Use API client (Postman/cURL) to send invalid data
- [ ] Bypass frontend validation with network requests
- [ ] Check database constraints (unique email)
- [ ] Verify password is hashed in database
- [ ] Test authorization checks

### Sample cURL Tests

```bash
# Test invalid email format
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "notanemail",
    "password": "password123",
    "role": "student"
  }'
# Response: {"success": false, "error": "Invalid email format"}

# Test invalid name (with numbers)
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John123",
    "email": "john@example.com",
    "password": "password123",
    "role": "student"
  }'
# Response: {"success": false, "error": "Name cannot contain numbers"}

# Test short password
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "12345",
    "role": "student"
  }'
# Response: {"success": false, "error": "Password must be at least 6 characters long"}
```

---

## 📊 Validation Summary Table

| Field | Type | Required | Min | Max | Pattern | Location |
|-------|------|----------|-----|-----|---------|----------|
| Name | Text | ✅ | 1 | 100 | [a-zA-Z\s'-] | Both |
| Email | Email | ✅ | - | 100 | RFC5322 | Both |
| Phone | Tel | ❌ | - | 20 | [\d+\-\s()] | Both |
| Password | Pass | ✅ | 6 | 100 | Any | Both |
| Role | Select | ✅ | - | - | student/teacher | Both |
| Subject | Text | ✅ | 2 | 100 | Any | Backend |
| Fee | Number | ✅ | 0 | 100000 | Decimal | Backend |
| Mode | Select | ✅ | - | - | online/offline/hybrid | Backend |
| Qualification | Text | ❌ | 2 | 255 | Any | Backend |
| Experience | Number | ❌ | 0 | 70 | Integer | Backend |
| Bio | Text | ❌ | 10 | 1000 | Any | Backend |
| Day | Select | ✅ | - | - | Mon-Sun | Backend |
| Time | Time | ✅ | - | - | HH:MM | Backend |

---

## 🔄 Validation Flow

```
User Input
    ↓
Frontend HTML5 Validation
    ↓ (invalid) ❌ Error message shown
    ↓ (valid)
Frontend Pattern Validation (ng-pattern)
    ↓ (invalid) ❌ Field marked invalid
    ↓ (valid)
Frontend TypeScript Validation
    ↓ (invalid) ❌ Form submission blocked
    ↓ (valid)
HTTP Request Sent
    ↓
Backend Service Validation
    ↓ (invalid) ❌ 400 Bad Request
    ↓ (valid)
Database Constraint Checks
    ↓ (invalid) ❌ 409 Conflict
    ↓ (valid)
Data Stored Successfully ✅
```

---

## 💡 Best Practices

1. **Always Validate Both Sides**
   - Frontend for UX
   - Backend for security

2. **Display Clear Error Messages**
   - Tell users what's wrong
   - Suggest the correct format

3. **Use Type Validation**
   - Email fields with `type="email"`
   - Tel fields with `type="tel"`
   - Password fields with `type="password"`

4. **Set Constraints**
   - maxlength prevents buffer overflow
   - pattern restricts allowed characters
   - min/max restricts numeric ranges

5. **Hash Sensitive Data**
   - Bcrypt for passwords
   - Never store plain text
   - Compare hashed values

6. **Use Database Constraints**
   - UNIQUE for email
   - FOREIGN KEYS for relationships
   - NOT NULL for required fields

---

## 📞 Error Messages

All error messages are clear and actionable:

| Issue | Message |
|-------|---------|
| Empty Name | "Name is required and cannot be empty" |
| Name with Numbers | "Name cannot contain numbers" |
| Invalid Email | "Invalid email format. Example: user@example.com" |
| Invalid Phone | "Phone number can only contain digits, +, -, spaces, and parentheses" |
| Short Password | "Password must be at least 6 characters long" |
| Invalid Fee | "Fee must be a valid number" |
| Start ≥ End Time | "Start time must be before end time" |
| Duplicate Email | "Email already exists" |

---

**Last Updated:** January 29, 2024  
**Version:** 1.0.0
