# Application Architecture & Flow Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (BROWSER)                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              React Frontend (Port 3000)                   │  │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────────────┐   │  │
│  │  │   Login    │ │  Register  │ │   Dashboard        │   │  │
│  │  │   Page     │ │   Page     │ │   (Statistics)     │   │  │
│  │  └────────────┘ └────────────┘ └────────────────────┘   │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │   Profile Page (User Details + Family Members)   │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │    Axios API Client + JWT Token Management       │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                    │
│                    HTTP/CORS Requests                           │
│                            │                                    │
└────────────────────────────┼────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                  API SERVER (Port 5000)                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Express.js Application Server                  │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │  Routes & Controllers                              │  │  │
│  │  │  ┌──────────────┐    ┌──────────────┐             │  │  │
│  │  │  │ Auth Routes  │    │  User Routes │             │  │  │
│  │  │  │              │    │              │             │  │  │
│  │  │  │ /register    │    │ /profile     │             │  │  │
│  │  │  │ /login       │    │ /family      │             │  │  │
│  │  │  │              │    │ /count       │             │  │  │
│  │  │  └──────────────┘    └──────────────┘             │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │  Middleware                                        │  │  │
│  │  │  ┌─────────────────┐  ┌─────────────────────────┐ │  │  │
│  │  │  │ JWT Verification│  │ CORS / Body Parser      │ │  │  │
│  │  │  └─────────────────┘  └─────────────────────────┘ │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             │                                   │
│                    Database Queries                             │
│                             │                                   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     MYSQL DATABASE                              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                                                          │  │
│  │  ┌────────────────────┐    ┌──────────────────────┐    │  │
│  │  │  Users Table       │    │ Family Members Table │    │  │
│  │  │                    │    │                      │    │  │
│  │  │ • id               │────│ • id                 │    │  │
│  │  │ • name             │    │ • userId (FK)        │    │  │
│  │  │ • email (UNIQUE)   │    │ • name               │    │  │
│  │  │ • password (HASH)  │    │ • relationship       │    │  │
│  │  │ • phone            │    │ • age                │    │  │
│  │  │ • bio              │    │ • createdAt          │    │  │
│  │  │ • dateOfBirth      │    └──────────────────────┘    │  │
│  │  │ • createdAt        │                                 │  │
│  │  │ • updatedAt        │                                 │  │
│  │  └────────────────────┘                                 │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Authentication & Session Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION FLOW                           │
└─────────────────────────────────────────────────────────────────┘

USER REGISTRATION:
─────────────────
  User Input (name, email, password)
           │
           ▼
  Frontend Validation
           │
           ▼
  POST /auth/register
           │
           ▼
  Backend Validation
           │
           ▼
  Check if Email Exists
           │
           ├─ YES → Error Response
           │
           └─ NO → Continue
                    │
                    ▼
              Hash Password (bcrypt)
                    │
                    ▼
              Store User in Database
                    │
                    ▼
              Success Response
                    │
                    ▼
              Redirect to Login


USER LOGIN:
──────────
  User Input (email, password)
           │
           ▼
  Frontend Validation
           │
           ▼
  POST /auth/login
           │
           ▼
  Backend Validation
           │
           ▼
  Find User by Email
           │
           ├─ NOT FOUND → Error Response
           │
           └─ FOUND → Compare Password
                       │
                       ├─ MISMATCH → Error Response
                       │
                       └─ MATCH → Continue
                                   │
                                   ▼
                            Generate JWT Token
                                   │
                                   ▼
                            Return Token + User Data
                                   │
                                   ▼
                            Store Token in localStorage
                                   │
                                   ▼
                            Redirect to Dashboard


PROTECTED REQUEST:
──────────────────
  Axios Request
           │
           ▼
  Interceptor: Attach JWT Token
  (Authorization: Bearer TOKEN)
           │
           ▼
  POST/GET/PUT/DELETE Request
           │
           ▼
  Backend: Verify Token
           │
           ├─ INVALID/EXPIRED → 401 Unauthorized
           │                     │
           │                     ▼
           │              Redirect to Login
           │
           └─ VALID → Continue
                       │
                       ▼
                Process Request
                       │
                       ▼
                Send Response


LOGOUT:
───────
  Click Logout Button
           │
           ▼
  Clear localStorage (token)
           │
           ▼
  Redirect to Login Page
```

---

## User Interface Flow

```
┌───────────────────────────────────────────────────────────────┐
│                   APPLICATION ROUTES MAP                      │
└───────────────────────────────────────────────────────────────┘

                       ┌─ / (Root)
                       │    │
                       │    ├─ If Logged In → /dashboard
                       │    └─ If Not → /login
                       │
        ┌──────────────┴──────────────────────┐
        │                                     │
        ▼                                     ▼
    /login                               /register
    (Protected)                          (Protected)
    │                                     │
    ├─ Public Route                       ├─ Public Route
    ├─ Only if NOT logged in              ├─ Only if NOT logged in
    │                                     │
    └─ Links to:                          └─ Links to:
       • /register                           • /login
       • /dashboard                          • /dashboard
                                             (after registration)
        
        ▼
    /dashboard
    (Protected)
    │
    ├─ Requires JWT Token
    ├─ Shows User Statistics Cards
    │  ├─ Total Users
    │  ├─ Users Today
    │  ├─ Users This Week
    │  ├─ Users This Month
    │  └─ Users This Year
    │
    └─ Navigation Links:
       • /profile
       • /logout

        ▼
    /profile
    (Protected)
    │
    ├─ Requires JWT Token
    ├─ Personal Information Section
    │  ├─ Name (Edit)
    │  ├─ Email (Read-only)
    │  ├─ Phone (Edit)
    │  ├─ Bio (Edit)
    │  └─ Date of Birth (Edit)
    │
    ├─ Family Members Section
    │  ├─ Add New Family Member
    │  │  ├─ Name (Input)
    │  │  ├─ Relationship (Select)
    │  │  └─ Age (Number)
    │  │
    │  └─ Family Member List
    │     ├─ Display Members
    │     ├─ Edit Member
    │     └─ Delete Member
    │
    └─ Buttons:
       • Save Profile
       • Logout
```

---

## Form Validation Flow

```
┌──────────────────────────────────────┐
│   FORM SUBMISSION FLOW               │
└──────────────────────────────────────┘

User Enters Data
       │
       ▼
Form Submit Event
       │
       ▼
Client-side Validation
       │
       ├─ Name: Required
       ├─ Email: Required + Email Format
       ├─ Password: Required + Min 6 chars
       └─ Other Fields: Various validations
       │
       ├─ ERRORS FOUND
       │       │
       │       ▼
       │  Show Error Messages
       │  (Red text under fields)
       │       │
       │       ▼
       │  Show Toast Error
       │       │
       │       └─ User Fixes & Resubmit
       │
       └─ NO ERRORS
               │
               ▼
        API Request to Backend
               │
               ├─ BACKEND ERROR
               │       │
               │       ▼
               │  Show Error Toast
               │
               └─ SUCCESS
                       │
                       ▼
                Show Success Toast
                       │
                       ▼
                (Optional) Redirect


┌──────────────────────────────────────┐
│   DYNAMIC FAMILY MEMBER FORM         │
└──────────────────────────────────────┘

Initial State:
  ┌─ Name Input (Empty)
  ├─ Relationship Select (Empty)
  └─ Age Input (Empty)
  └─ Add Button

User Fills Data:
  ┌─ Name: "Mother"
  ├─ Relationship: "Mother"
  └─ Age: "50"
  └─ Click Add Button

Validation:
  ├─ All fields required?
  └─ If YES:
      └─ Submit to API

Response:
  ├─ Success:
  │   ├─ Clear form fields
  │   ├─ Show Success Toast
  │   └─ Refresh Family List
  │
  └─ Error:
      └─ Show Error Toast

Family Member Card:
  ┌─ Display: Mother, Mother, 50
  ├─ Edit Button → Edit Mode
  ├─ Update Form
  └─ Delete Button → Confirm & Delete
```

---

## Token Flow Diagram

```
┌──────────────────────────────────────┐
│    JWT TOKEN LIFECYCLE               │
└──────────────────────────────────────┘

1. GENERATION (Login)
   ───────────────────
   
   Login Successful
           │
           ▼
   Create JWT Payload:
   {
     userId: 123,
     iat: timestamp,
     exp: timestamp + 24h
   }
           │
           ▼
   Sign with JWT_SECRET
           │
           ▼
   Return Token to Client
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
           │
           ▼
   Store in localStorage


2. STORAGE (Client)
   ─────────────────
   localStorage.token = "eyJhbGciOiJ..."
           │
           ▼
   Available until manually cleared


3. USAGE (Every Protected Request)
   ────────────────────────────────
   Request to Protected Endpoint
           │
           ▼
   Axios Interceptor
           │
           ▼
   Get token from localStorage
           │
           ▼
   Add to Headers:
   Authorization: Bearer eyJhbGciOiJ...
           │
           ▼
   Send Request


4. VERIFICATION (Server)
   ──────────────────────
   Receive Request
           │
           ▼
   Check Authorization Header
           │
           ├─ NO TOKEN → 401 Unauthorized
           │
           └─ TOKEN FOUND
               │
               ▼
           Extract Token
               │
               ▼
           Verify Signature with JWT_SECRET
               │
               ├─ INVALID → 401 Unauthorized
               │
               └─ VALID
                   │
                   ▼
               Check Expiration (exp)
                   │
                   ├─ EXPIRED → 401 Unauthorized
                   │
                   └─ NOT EXPIRED
                       │
                       ▼
                   Extract userId from payload
                       │
                       ▼
                   Attach to req.userId
                       │
                       ▼
                   Process Request


5. REMOVAL (Logout)
   ────────────────
   Click Logout Button
           │
           ▼
   localStorage.removeItem('token')
           │
           ▼
   Token no longer available
           │
           ▼
   Next request: No Authorization Header
           │
           ▼
   Redirected to Login Page
```

---

## Data Flow Example: Add Family Member

```
┌─────────────────────────────────────────────────────────┐
│   DATA FLOW: ADD FAMILY MEMBER                          │
└─────────────────────────────────────────────────────────┘

FRONTEND:
─────────
  User fills form:
    Name: "Sister"
    Relationship: "Sister"
    Age: 25
           │
           ▼
  User clicks "Add" Button
           │
           ▼
  Validation Check
           │
           └─ All required? YES
                │
                ▼
           Submit to API


  POST /api/user/family
  Headers:
    Authorization: Bearer JWT_TOKEN
    Content-Type: application/json
  Body:
    {
      name: "Sister",
      relationship: "Sister",
      age: 25
    }


BACKEND:
────────
  Receive Request
           │
           ▼
  Middleware: Verify JWT Token
           │
           ├─ Invalid? → 401 Error
           │
           └─ Valid → Extract userId
                │
                ▼
           Router: /user/family POST
                │
                ▼
           Controller: addFamilyMember()
                │
                ├─ Validate Input
                │  ├─ name required?
                │  ├─ relationship required?
                │  └─ age required?
                │
                ├─ Error → Return 400
                │
                └─ Valid → Continue
                    │
                    ▼
               Database Query:
               INSERT INTO family_members
               (userId, name, relationship, age)
               VALUES (123, "Sister", "Sister", 25)
                    │
                    ├─ Error → Return 500
                    │
                    └─ Success
                        │
                        ▼
                   Return Response:
                   {
                     message: "Added successfully",
                     memberId: 456
                   }


FRONTEND (Response):
───────────────────
  Success Response Received
           │
           ▼
  Show Toast: "Family member added successfully"
           │
           ▼
  Clear Form Fields
           │
           ▼
  Fetch Updated Family Members List
           │
           ▼
  Display Updated List in UI
           │
           ▼
  Sister card appears on Profile page
```

---

## Error Handling Flow

```
┌──────────────────────────────────────┐
│    ERROR HANDLING FLOW               │
└──────────────────────────────────────┘

VALIDATION ERROR (Frontend):
────────────────────────────
  Form Submission
       │
       ▼
  Validation Check
       │
       └─ FAILED
           │
           ▼
       Store Error Messages in State:
       {
         name: "Name is required",
         email: "Invalid email format",
         password: "Min 6 characters"
       }
           │
           ▼
       Display Error Text Below Fields
           │
           ▼
       Show Error Toast
           │
           ▼
       Highlight Invalid Fields


API ERROR (Network/Backend):
────────────────────────────
  Send Request
       │
       ▼
  Backend Returns Error:
  {
    status: 400,
    data: {
      message: "Email already exists"
    }
  }
           │
           ▼
  Axios Catches Error
       │
       ├─ Network Error
       │  └─ Show: "Connection failed"
       │
       └─ Backend Error
           │
           ├─ 400: Bad Request
           │  └─ Show returned message
           │
           ├─ 401: Unauthorized
           │  └─ Clear token
           │  └─ Redirect to Login
           │
           ├─ 500: Server Error
           │  └─ Show: "Server error"
           │
           └─ Other
              └─ Show: "Something went wrong"
           │
           ▼
       Show Error Toast


TOKEN EXPIRATION:
─────────────────
  Make Protected Request
       │
       ▼
  Backend: Token Expired
       │
       ▼
  Return 401 Unauthorized
       │
       ▼
  Frontend Intercepts 401
       │
       ▼
  Clear localStorage
       │
       ▼
  Redirect to /login
       │
       ▼
  Show Toast: "Session expired, please login"
```

---

This comprehensive diagram shows the complete architecture, data flow, and interactions in the application!
