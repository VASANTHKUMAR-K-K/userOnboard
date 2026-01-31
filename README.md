# Full Stack Authentication Application

A complete full-stack web application with React frontend and Node.js/Express backend with JWT authentication, MySQL database, and Bootstrap UI.

## Features

### Backend
- JWT-based authentication
- User registration with bcrypt password hashing
- User login with JWT token generation
- Protected endpoints requiring authentication
- User profile management
- Family members CRUD operations
- User count statistics with date filtering
- MySQL database integration

### Frontend
- Responsive design with Bootstrap
- User registration and login pages
- Protected routes
- User profile page with dynamic family member management
- Dashboard with user statistics (today, week, month, year filters)
- Toast notifications for success/error/warning messages
- Form validation with error display
- Redirect logged-in users from login page
- Session management with token storage

## Project Structure

```
backend/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   └── userController.js
├── middleware/
│   └── auth.js
├── routes/
│   ├── auth.js
│   └── user.js
├── server.js
├── package.json
├── .env
└── database.sql

frontend/
├── src/
│   ├── api/
│   │   ├── apiClient.js
│   │   └── endpoints.js
│   ├── components/
│   │   └── PrivateRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Profile.jsx
│   │   └── Dashboard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create MySQL database:
```bash
mysql -u root -p < database.sql
```

4. Update `.env` file with your database credentials:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=auth_db
JWT_SECRET=your_secret_key_change_this_in_production
JWT_EXPIRE=24h
```

5. Start the backend server:
```bash
npm start
# Or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get JWT token

### User Profile
- `GET /api/user/profile` - Get user profile (protected)
- `PUT /api/user/profile` - Update user profile (protected)

### Family Members
- `POST /api/user/family` - Add family member (protected)
- `GET /api/user/family` - Get family members (protected)
- `PUT /api/user/family/:memberId` - Update family member (protected)
- `DELETE /api/user/family/:memberId` - Delete family member (protected)

### Statistics
- `GET /api/user/count?filter=today|week|month|year` - Get user count with optional date filter

## Database Schema

### Users Table
```sql
- id (INT, Primary Key)
- name (VARCHAR)
- email (VARCHAR, Unique)
- password (VARCHAR, Hashed)
- phone (VARCHAR)
- bio (TEXT)
- dateOfBirth (DATE)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)
```

### Family Members Table
```sql
- id (INT, Primary Key)
- userId (INT, Foreign Key)
- name (VARCHAR)
- relationship (VARCHAR)
- age (INT)
- createdAt (TIMESTAMP)
```

## Usage Flow

1. **Register**: New users can register with name, email, and password
2. **Login**: Users login with email and password to receive JWT token
3. **Profile**: Logged-in users can view and update their profile
4. **Family Members**: Users can dynamically add/edit/delete family members
5. **Dashboard**: Dashboard shows user statistics with date-based filters
6. **Logout**: Users can logout, which clears the session
7. **Protected Routes**: Unauthorized users are redirected to login page

## Features Implemented

✅ JWT authentication with bcrypt password hashing
✅ User registration and login
✅ Protected routes requiring authentication
✅ Profile management with personal details
✅ Dynamic family member management
✅ User statistics dashboard with date filters
✅ Form validation with error messages
✅ Toast notifications
✅ Responsive Bootstrap design
✅ Axios interceptor for automatic token attachment
✅ Redirect logic for logged-in users
✅ Session-based authentication with token storage

## Technologies Used

### Backend
- Node.js
- Express.js
- MySQL2
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- CORS

### Frontend
- React 19
- Vite
- React Router v6
- Axios
- Bootstrap 5
- React Toastify

## Security Considerations

- Passwords are hashed using bcryptjs
- JWT tokens are used for authentication
- Tokens expire after configured time
- Protected routes require valid tokens
- CORS is enabled for safe cross-origin requests
- Environment variables store sensitive data

## Future Enhancements

- Email verification
- Password reset functionality
- Two-factor authentication
- Role-based access control
- User activity logging
- Advanced filtering and search
- Profile picture upload
- API rate limiting
- Enhanced error handling

## License

MIT License
