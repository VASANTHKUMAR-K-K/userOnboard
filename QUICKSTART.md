# Quick Start Guide

## Step 1: Setup MySQL Database

First, you need to create the database and tables. Open MySQL and run:

```sql
CREATE DATABASE IF NOT EXISTS auth_db;
USE auth_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  bio TEXT,
  dateOfBirth DATE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS family_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  relationship VARCHAR(100) NOT NULL,
  age INT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_userId ON family_members(userId);
```

Or run the SQL file:
```bash
mysql -u root -p < backend/database.sql
```

## Step 2: Setup Backend

```bash
cd backend
npm install
```

Update `.env` file with your MySQL credentials:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=auth_db
JWT_SECRET=your_secret_key_change_this_in_production
JWT_EXPIRE=24h
```

Start the server:
```bash
npm start
# or npm run dev (for development with auto-reload)
```

Backend will run on: **http://localhost:5000**

## Step 3: Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on: **http://localhost:5173**

## Application Flow

1. **Landing Page**: Users are redirected to login if not authenticated
2. **Register Page** (`/register`): 
   - Create new account
   - Form validation
   - Toast notification on success/error
3. **Login Page** (`/login`):
   - Enter email and password
   - JWT token stored in localStorage
   - Redirects to dashboard after successful login
4. **Dashboard** (`/dashboard`):
   - View total users and filtered counts (today, week, month, year)
   - Cards showing user statistics
   - Button to go to profile
5. **Profile Page** (`/profile`):
   - View and edit personal details (name, email, phone, bio, DOB)
   - Manage family members (add, edit, delete)
   - Dynamic family member form
6. **Logout**: Clears token and redirects to login

## API Testing

You can test the API endpoints using Postman or curl:

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Profile (requires token)
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Add Family Member (requires token)
```bash
curl -X POST http://localhost:5000/api/user/family \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"name":"Mother","relationship":"Mother","age":"50"}'
```

## Key Features Implemented

### Authentication
- ✅ JWT token-based authentication
- ✅ Bcrypt password hashing
- ✅ Token expiration (24 hours)
- ✅ Automatic token attachment via Axios interceptor

### Frontend
- ✅ Form validation with error messages
- ✅ Toast notifications (success, error, warning)
- ✅ Protected routes (PrivateRoute component)
- ✅ Redirect logged-in users from login page
- ✅ Responsive Bootstrap design
- ✅ Dynamic form fields

### Backend
- ✅ RESTful API endpoints
- ✅ CORS enabled
- ✅ Environment variable configuration
- ✅ Protected routes with JWT middleware
- ✅ Error handling

### Database
- ✅ Secure password storage (hashed)
- ✅ User table with all required fields
- ✅ Family members table with relationships
- ✅ Indexes for performance
- ✅ Foreign key constraints

## File Structure

```
d:\task\
├── backend/
│   ├── config/database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── middleware/auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── user.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── database.sql
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── apiClient.js
│   │   │   └── endpoints.js
│   │   ├── components/PrivateRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
├── .gitignore
└── README.md
```

## Troubleshooting

### Issue: "Cannot connect to database"
- Check MySQL is running
- Verify database name in `.env` matches the created database
- Check username and password are correct

### Issue: "Token expired" or "Unauthorized"
- Token validity is 24 hours, login again
- Check Authorization header is correct: `Bearer TOKEN`
- Verify JWT_SECRET in backend matches

### Issue: CORS errors
- Backend has CORS enabled, frontend API URL must match
- Check VITE_API_URL in frontend `.env`

### Issue: Login redirects to login page
- Check token is properly stored in localStorage
- Verify JWT token is valid
- Check browser console for errors

## Dependencies

### Backend
- express: Web framework
- mysql2: MySQL database driver
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- dotenv: Environment variables
- cors: Cross-origin requests
- body-parser: Request body parsing

### Frontend
- react: UI library
- react-dom: DOM rendering
- react-router-dom: Routing
- axios: HTTP client
- bootstrap: CSS framework
- react-toastify: Notifications

## Next Steps

1. You can modify the JWT_SECRET in backend `.env` for production
2. Add email verification for registration
3. Implement password reset functionality
4. Add user roles and permissions
5. Implement refresh token mechanism
6. Add more detailed user profile fields
7. Create admin dashboard for user management
8. Add profile picture upload

---

**Note**: This is a basic implementation. For production use, implement additional security measures like:
- Rate limiting
- HTTPS/SSL
- Input sanitization
- More robust error handling
- Logging and monitoring
- Database backups
