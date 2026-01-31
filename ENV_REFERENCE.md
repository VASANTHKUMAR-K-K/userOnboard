# Environment Variables Reference

## Backend Environment Variables

### File: `backend/.env`

```env
# Server Configuration
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=auth_db

# JWT Configuration
JWT_SECRET=your_secret_key_change_this_in_production
JWT_EXPIRE=24h
```

### Variable Explanations

#### SERVER
- **PORT**: The port number on which the Express server will run
  - Default: `5000`
  - Change if port 5000 is already in use

#### DATABASE
- **DB_HOST**: MySQL server hostname
  - Default: `localhost`
  - Change if MySQL is on a different server
  - Example: `192.168.1.100` or `db.example.com`

- **DB_USER**: MySQL username
  - Default: `root`
  - Change to your MySQL user

- **DB_PASSWORD**: MySQL password
  - Default: empty (no password)
  - Add your MySQL password here

- **DB_NAME**: Database name
  - Default: `auth_db`
  - Must match the database created in MySQL

#### JWT AUTHENTICATION
- **JWT_SECRET**: Secret key for signing JWT tokens
  - Default: `your_secret_key_change_this_in_production`
  - ⚠️ IMPORTANT: Change this to a secure random string in production
  - Example: `aK8#mQ$9@pL2%xR4!bN6`
  - Minimum 32 characters recommended for production
  - Used for: Signing and verifying tokens

- **JWT_EXPIRE**: Token expiration time
  - Default: `24h` (24 hours)
  - Format: `<number><unit>`
  - Units: s (seconds), m (minutes), h (hours), d (days)
  - Examples: `1h`, `30m`, `7d`, `3600s`

---

## Frontend Environment Variables

### File: `frontend/.env`

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
```

### Variable Explanations

- **VITE_API_URL**: Backend API base URL
  - Default: `http://localhost:5000/api`
  - Used in: Axios API client configuration
  - Change based on backend server location
  - Must include `/api` prefix
  - Examples:
    - Development: `http://localhost:5000/api`
    - Staging: `https://staging-api.example.com/api`
    - Production: `https://api.example.com/api`

---

## Environment Setup Examples

### Development Environment

#### backend/.env
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=auth_db
JWT_SECRET=dev_secret_key_123456
JWT_EXPIRE=24h
```

#### frontend/.env
```env
VITE_API_URL=http://localhost:5000/api
```

---

### Staging Environment

#### backend/.env
```env
PORT=5000
DB_HOST=staging-db.internal.com
DB_USER=staging_user
DB_PASSWORD=staging_password_123
DB_NAME=auth_db_staging
JWT_SECRET=staging_secret_key_abcdef123456
JWT_EXPIRE=24h
```

#### frontend/.env
```env
VITE_API_URL=https://staging-api.internal.com/api
```

---

### Production Environment

#### backend/.env
```env
PORT=80
DB_HOST=prod-db.internal.com
DB_USER=prod_user
DB_PASSWORD=strong_production_password_!@#$%
DB_NAME=auth_db_prod
JWT_SECRET=super_secure_production_key_min_32_chars_!@#$%^&*()
JWT_EXPIRE=7d
```

#### frontend/.env
```env
VITE_API_URL=https://api.example.com/api
```

---

## Security Best Practices

### JWT_SECRET
1. **Generate Strong Key**:
   ```bash
   # Using Node.js
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   
   # Using OpenSSL
   openssl rand -hex 32
   ```

2. **Never commit to Git**: Add `.env` to `.gitignore`
3. **Different per environment**: Never use development secret in production
4. **Minimum 32 characters**: For production security
5. **Rotate periodically**: Change secret keys quarterly

### Database Credentials
1. Use strong passwords (min 12 characters)
2. Use database users with limited privileges
3. Never hardcode credentials
4. Use environment variables only
5. Restrict database access by IP

### API URL
1. Use HTTPS in production
2. Ensure CORS is properly configured
3. Never expose development endpoints in production

---

## Common Issues & Solutions

### Issue: "Cannot connect to database"
**Solution**: Check these environment variables:
- `DB_HOST`: Is MySQL running on this host?
- `DB_USER`: Is this user created?
- `DB_PASSWORD`: Is password correct?
- `DB_NAME`: Does this database exist?

```bash
# Test MySQL connection
mysql -h DB_HOST -u DB_USER -p DB_PASSWORD DB_NAME
```

---

### Issue: "401 Unauthorized" on protected routes
**Solution**: Check these:
- `JWT_SECRET`: Must be identical on frontend and backend
- Token expiration: Check `JWT_EXPIRE` setting
- Request headers: Ensure Authorization header is sent
- Token validity: Check if token is corrupted

---

### Issue: "API not responding" from frontend
**Solution**: Check these:
- `VITE_API_URL`: Must match backend server location
- Backend is running on configured `PORT`
- CORS is enabled on backend
- No firewall blocking the connection
- Network connectivity between frontend and backend

---

### Issue: "CORS error"
**Solution**:
- Verify backend CORS is enabled
- Check `VITE_API_URL` matches allowed origin
- Ensure Content-Type header is set
- Check for preflight request issues

---

## Environment Variable Naming Conventions

### Backend (Node.js)
- Use `UPPERCASE_WITH_UNDERSCORES`
- Prefix: `DB_` for database, `JWT_` for auth, `PORT` for server
- Access in code: `process.env.PORT`

### Frontend (Vite)
- Use `UPPERCASE_WITH_UNDERSCORES`
- Prefix: `VITE_` (required for Vite to expose)
- Access in code: `import.meta.env.VITE_API_URL`

---

## How to Use Environment Variables

### Backend (Node.js)
```javascript
require('dotenv').config();

const port = process.env.PORT || 5000;
const dbHost = process.env.DB_HOST;
const jwtSecret = process.env.JWT_SECRET;
```

### Frontend (Vite)
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
// Access in: http://localhost:5173/?API=${apiUrl}
```

---

## Variable Validation Checklist

Before starting the application:

### Backend
- [ ] `PORT` is set and not conflicting with other services
- [ ] `DB_HOST` is accessible
- [ ] `DB_USER` and `DB_PASSWORD` are correct
- [ ] `DB_NAME` database exists
- [ ] `JWT_SECRET` is strong and unique
- [ ] `JWT_EXPIRE` is in valid format

### Frontend
- [ ] `VITE_API_URL` points to correct backend server
- [ ] Includes `/api` suffix
- [ ] Backend server is running
- [ ] No typos in URL

---

## Environment Variables File Template

### backend/.env.example
```env
# Server Configuration
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=auth_db

# JWT Configuration
JWT_SECRET=change_me_in_production
JWT_EXPIRE=24h
```

### frontend/.env.example
```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
```

**Note**: Copy `.example` files and rename to `.env`, then update values for your environment.

---

## Recommended Environment Configuration

### Development
```
Fast iteration, easy debugging, minimal security
JWT_EXPIRE=24h
JWT_SECRET=simple_dev_key
DB_PASSWORD=optional
```

### Staging
```
Near-production setup, security testing
JWT_EXPIRE=24h
JWT_SECRET=strong_staging_key
DB_PASSWORD=required
HTTPS URLs
```

### Production
```
Maximum security, monitoring, reliability
JWT_EXPIRE=7d or 1h (depending on business logic)
JWT_SECRET=cryptographically_secure_key
DB_PASSWORD=very_strong_password
HTTPS URLs
Environment variables from secure vault
```

---

## Updating Environment Variables

### During Development
1. Edit `.env` file directly
2. Restart the server to apply changes
3. Clear browser cache/localStorage if needed

### During Production Deployment
1. Never edit `.env` directly
2. Use environment management system
3. Use deployment pipeline to set variables
4. Keep backup of previous configuration
5. Plan for zero-downtime deployment

---

This comprehensive guide covers all environment variables needed for the application!
