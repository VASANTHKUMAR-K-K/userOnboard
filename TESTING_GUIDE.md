# Testing Guide

Complete guide for testing the application endpoints and features.

## Prerequisites

- Backend server running on `http://localhost:5000`
- Frontend running on `http://localhost:5173`
- MySQL database created
- Postman or cURL installed (for API testing)

---

## Part 1: API Testing (Postman/cURL)

### 1.1 User Registration

**Endpoint**: `POST /api/auth/register`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Using cURL**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Expected Response** (201):
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

**Test Cases**:
- ✓ Valid registration data
- ✓ Missing name (should fail)
- ✓ Missing email (should fail)
- ✓ Missing password (should fail)
- ✓ Duplicate email (should fail)
- ✓ Invalid email format (should fail)
- ✓ Password too short (should fail)

---

### 1.2 User Login

**Endpoint**: `POST /api/auth/login`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Using cURL**:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Expected Response** (200):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Test Cases**:
- ✓ Correct credentials
- ✓ Wrong password
- ✓ Non-existent email
- ✓ Missing email (should fail)
- ✓ Missing password (should fail)
- ✓ Empty credentials (should fail)

---

### 1.3 Get User Profile

**Endpoint**: `GET /api/user/profile`

**Request Headers**:
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Replace `<JWT_TOKEN>` with token from login response**

**Using cURL**:
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json"
```

**Expected Response** (200):
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": null,
  "bio": null,
  "dateOfBirth": null
}
```

**Test Cases**:
- ✓ Valid token
- ✓ Invalid token (should fail)
- ✓ Expired token (should fail)
- ✓ No token provided (should fail)
- ✓ Malformed Authorization header (should fail)

---

### 1.4 Update User Profile

**Endpoint**: `PUT /api/user/profile`

**Request Headers**:
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "John Updated",
  "phone": "1234567890",
  "bio": "Software Developer",
  "dateOfBirth": "1990-01-15"
}
```

**Using cURL**:
```bash
curl -X PUT http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "phone": "1234567890",
    "bio": "Software Developer",
    "dateOfBirth": "1990-01-15"
  }'
```

**Expected Response** (200):
```json
{
  "message": "Profile updated successfully"
}
```

**Test Cases**:
- ✓ Update with valid data
- ✓ Update one field only
- ✓ Update with invalid date format (should fail)
- ✓ No authorization header (should fail)

---

### 1.5 Add Family Member

**Endpoint**: `POST /api/user/family`

**Request Headers**:
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Mother",
  "relationship": "Mother",
  "age": 55
}
```

**Using cURL**:
```bash
curl -X POST http://localhost:5000/api/user/family \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mother",
    "relationship": "Mother",
    "age": 55
  }'
```

**Expected Response** (201):
```json
{
  "message": "Family member added successfully",
  "memberId": 1
}
```

**Test Cases**:
- ✓ Valid family member data
- ✓ Missing name (should fail)
- ✓ Missing relationship (should fail)
- ✓ Missing age (should fail)
- ✓ Invalid age (non-numeric, should fail)
- ✓ No authorization (should fail)

---

### 1.6 Get Family Members

**Endpoint**: `GET /api/user/family`

**Request Headers**:
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Using cURL**:
```bash
curl -X GET http://localhost:5000/api/user/family \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json"
```

**Expected Response** (200):
```json
[
  {
    "id": 1,
    "userId": 1,
    "name": "Mother",
    "relationship": "Mother",
    "age": 55,
    "createdAt": "2024-01-31T10:00:00.000Z"
  },
  {
    "id": 2,
    "userId": 1,
    "name": "Sister",
    "relationship": "Sister",
    "age": 30,
    "createdAt": "2024-01-31T10:05:00.000Z"
  }
]
```

**Test Cases**:
- ✓ Get members for user with family
- ✓ Get members for user with no family (empty array)
- ✓ No authorization (should fail)

---

### 1.7 Update Family Member

**Endpoint**: `PUT /api/user/family/:memberId`

**Request Headers**:
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Mom",
  "relationship": "Mother",
  "age": 56
}
```

**Using cURL**:
```bash
curl -X PUT http://localhost:5000/api/user/family/1 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mom",
    "relationship": "Mother",
    "age": 56
  }'
```

**Expected Response** (200):
```json
{
  "message": "Family member updated successfully"
}
```

**Test Cases**:
- ✓ Update with valid data
- ✓ Update non-existent member (should fail)
- ✓ Update another user's member (should fail)
- ✓ No authorization (should fail)

---

### 1.8 Delete Family Member

**Endpoint**: `DELETE /api/user/family/:memberId`

**Request Headers**:
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Using cURL**:
```bash
curl -X DELETE http://localhost:5000/api/user/family/1 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json"
```

**Expected Response** (200):
```json
{
  "message": "Family member deleted successfully"
}
```

**Test Cases**:
- ✓ Delete existing member
- ✓ Delete non-existent member (should fail)
- ✓ Delete another user's member (should fail)
- ✓ No authorization (should fail)

---

### 1.9 Get Users Count

**Endpoint**: `GET /api/user/count`

**Query Parameters** (optional):
- `filter`: `today`, `week`, `month`, `year`

**Request Headers**:
```
Content-Type: application/json
```

**Using cURL** (no filter):
```bash
curl -X GET "http://localhost:5000/api/user/count" \
  -H "Content-Type: application/json"
```

**Using cURL** (with filter):
```bash
curl -X GET "http://localhost:5000/api/user/count?filter=today" \
  -H "Content-Type: application/json"
```

**Expected Response** (200):
```json
{
  "total": 5,
  "filter": "today"
}
```

**Test Cases**:
- ✓ Get total count (no filter)
- ✓ Get today's count
- ✓ Get this week's count
- ✓ Get this month's count
- ✓ Get this year's count
- ✓ Invalid filter (should return total)

---

## Part 2: Frontend Testing

### 2.1 Register Page

**URL**: `http://localhost:5173/register`

**Test Cases**:

#### Form Validation
- [ ] Empty form: Should show errors for all fields
- [ ] Only name filled: Should show errors for email and password
- [ ] Invalid email: Should show "Invalid email format" error
- [ ] Short password: Should show "Password must be at least 6 characters"
- [ ] Valid form: Should submit successfully

#### API Integration
- [ ] Register new user: Should succeed and redirect to login
- [ ] Register existing email: Should show error toast
- [ ] Network error: Should show error toast

#### UI/UX
- [ ] Error messages appear in red below fields
- [ ] Errors clear when user corrects field
- [ ] Success redirects to login in 1.5 seconds
- [ ] Link to login page works
- [ ] Form is responsive on mobile/tablet

---

### 2.2 Login Page

**URL**: `http://localhost:5173/login`

**Test Cases**:

#### Form Validation
- [ ] Empty form: Should show errors
- [ ] Wrong password: Should show error message
- [ ] Non-existent email: Should show error message
- [ ] Valid credentials: Should submit successfully

#### API Integration
- [ ] Successful login: Redirects to dashboard
- [ ] Token stored in localStorage: Check browser dev tools
- [ ] Failed login: Shows error toast

#### Redirect Logic
- [ ] Already logged in user: Redirect to dashboard
- [ ] No token: Can access login page
- [ ] Invalid token: Redirects to login on protected route

#### UI/UX
- [ ] Form is responsive
- [ ] Link to register page works
- [ ] Toast notifications appear and disappear

---

### 2.3 Dashboard Page

**URL**: `http://localhost:5173/dashboard`

**Test Cases**:

#### Authentication
- [ ] Requires login: Redirect if not authenticated
- [ ] Show dashboard if logged in
- [ ] Token in Authorization header: Check network tab

#### Statistics Cards
- [ ] Total users card displays count
- [ ] Today card displays correct count
- [ ] Week card displays correct count
- [ ] Month card displays correct count
- [ ] Year card displays correct count

#### Data Updates
- [ ] Refresh button updates stats
- [ ] New user registered: Count increases
- [ ] Cards update in real-time or after refresh

#### Navigation
- [ ] My Profile link navigates to /profile
- [ ] Logout button clears token and redirects
- [ ] After logout: Cannot access dashboard directly

#### Responsive Design
- [ ] Desktop (1920px): 5 cards in 2 rows
- [ ] Tablet (768px): 2-3 cards per row
- [ ] Mobile (375px): 1 card per row

---

### 2.4 Profile Page

**URL**: `http://localhost:5173/profile`

**Test Cases**:

#### Authentication
- [ ] Requires login: Redirect if not authenticated
- [ ] Load user data after login
- [ ] Token in Authorization header: Check network tab

#### Personal Information Section
- [ ] Name field loads from API
- [ ] Email field is read-only
- [ ] Phone field editable
- [ ] Bio textarea editable
- [ ] Date of Birth date picker works

#### Form Submission
- [ ] Save Profile button submits data
- [ ] Success toast appears
- [ ] Data persists after refresh
- [ ] Error toast on failed save

#### Family Members Section
- [ ] Initial load shows family list
- [ ] Can add new member with all fields
- [ ] Required validation for name, relationship, age
- [ ] Relationship dropdown shows all options:
  - [ ] Father, Mother, Brother, Sister
  - [ ] Spouse, Child, Grandparent, Other
- [ ] Add button creates member and shows in list
- [ ] Toast shows on successful add

#### Family Member List
- [ ] Displays all family members in cards
- [ ] Shows: Name, Relationship, Age
- [ ] Each card has Edit and Delete buttons
- [ ] Edit mode: Shows form inputs
- [ ] Edit mode: Can save changes
- [ ] Edit mode: Can cancel without saving
- [ ] Delete button removes member after confirmation
- [ ] Success toast after delete
- [ ] "No family members" message when empty

#### Navigation
- [ ] Logout button clears token
- [ ] Logout redirects to login page
- [ ] Can navigate back to dashboard

#### Responsive Design
- [ ] Personal info fields stack on mobile
- [ ] Family member cards responsive
- [ ] Forms fit screen on all sizes

---

### 2.5 Protected Routes

**Test Cases**:

#### Route Protection
- [ ] Can access /login without token
- [ ] Can access /register without token
- [ ] Cannot access /dashboard without token (redirects to login)
- [ ] Cannot access /profile without token (redirects to login)
- [ ] Can access with valid token

#### Token Management
- [ ] Token from localStorage attached to requests
- [ ] Axios interceptor adds Bearer token
- [ ] Invalid token: Redirects to login
- [ ] Expired token: Redirects to login

#### Redirect Logic
- [ ] Logged in user accessing /login → Redirects to /dashboard
- [ ] Logged in user accessing /register → Redirects to /dashboard
- [ ] Root path "/" → Redirects to /dashboard if logged in
- [ ] Root path "/" → Redirects to /login if not logged in

---

## Part 3: Integration Testing

### 3.1 Complete User Flow

**Test Scenario: New User Registration to Profile**

```
1. Start at: http://localhost:5173
   Expected: Redirect to /login

2. Click "Register" link
   Expected: Navigate to /register

3. Fill registration form:
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "password123"
   Expected: Form validation passes

4. Click Register button
   Expected: 
   - Success toast appears
   - Redirects to /login in 1.5 seconds
   - Database updated with new user

5. Login with new credentials
   Expected:
   - Success toast appears
   - JWT token received and stored
   - Redirects to /dashboard

6. Click "My Profile"
   Expected: Navigate to /profile with user data loaded

7. Update profile:
   - Phone: "1234567890"
   - Bio: "Test user bio"
   - DOB: "1990-01-15"
   Expected: Save successful toast

8. Add family member:
   - Name: "Father"
   - Relationship: "Father"
   - Age: "60"
   Expected: Member added to list

9. Edit family member:
   - Change age to "61"
   Expected: Changes saved

10. Delete family member
    Expected: Member removed from list

11. Click Logout
    Expected:
    - Token cleared
    - Redirected to /login
    - Cannot access /profile without login
```

### 3.2 Security Testing

```
- [ ] Modify token in localStorage: Protected routes fail
- [ ] Try accessing /profile directly: Redirects to /login
- [ ] Network throttling: Loading states work
- [ ] Try SQL injection in login: Properly escaped
- [ ] Try XSS in form fields: Escaped properly
- [ ] CORS preflight: Handled correctly
- [ ] Invalid JSON response: Error handled gracefully
```

---

## Part 4: Performance Testing

### 4.1 Load Times
- [ ] Login page loads in < 2 seconds
- [ ] Dashboard loads in < 2 seconds
- [ ] Profile page loads in < 2 seconds
- [ ] API responses in < 1 second

### 4.2 Network Optimization
- [ ] Minimal bundle size
- [ ] No console errors
- [ ] No memory leaks
- [ ] Images optimized (if any)

---

## Part 5: Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## Part 6: Responsive Design Testing

### Desktop (1920x1080)
- [ ] All elements visible
- [ ] No horizontal scrolling
- [ ] Cards in proper grid

### Tablet (768x1024)
- [ ] Content readable
- [ ] Touch targets adequate
- [ ] Navigation accessible

### Mobile (375x667)
- [ ] Single column layout
- [ ] Touch-friendly buttons
- [ ] No overflow
- [ ] Form inputs accessible

---

## Test Data

### Test User 1
```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password": "password123"
}
```

### Test User 2
```json
{
  "name": "Bob Smith",
  "email": "bob@example.com",
  "password": "password456"
}
```

### Test Family Members
```json
[
  {"name": "Father", "relationship": "Father", "age": 60},
  {"name": "Mother", "relationship": "Mother", "age": 58},
  {"name": "Sister", "relationship": "Sister", "age": 30},
  {"name": "Brother", "relationship": "Brother", "age": 28}
]
```

---

## Checklist for Deployment

Before deploying to production:

- [ ] All API endpoints tested
- [ ] All frontend pages tested
- [ ] Protected routes verified
- [ ] Database queries optimized
- [ ] Error messages user-friendly
- [ ] No console errors
- [ ] No sensitive data in logs
- [ ] HTTPS configured
- [ ] CORS properly configured
- [ ] Database backups set up
- [ ] Monitoring alerts configured
- [ ] Rate limiting implemented
- [ ] Input validation on backend
- [ ] Output encoding applied
- [ ] Security headers added

---

This comprehensive testing guide ensures complete verification of the application!
