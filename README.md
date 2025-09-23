# Node.js REST API with JWT Authentication

A complete and secure REST API built with Node.js, Express, MongoDB, and JWT authentication.

## Features

- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes with middleware
- ✅ MongoDB integration with Mongoose
- ✅ Input validation and error handling
- ✅ Rate limiting for security
- ✅ CORS and security headers
- ✅ Admin role-based access
- ✅ User profile management

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Hashing**: bcryptjs
- **Security**: Helmet, CORS, Rate Limiting

## Project Structure

```
├── server.js              # Main application file
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables
├── config/
│   └── database.js        # MongoDB connection
├── models/
│   └── User.js            # User schema
├── controllers/
│   └── authController.js  # Authentication logic
├── middleware/
│   └── auth.js            # JWT verification
└── routes/
    ├── auth.js            # Authentication routes
    └── protected.js       # Protected routes
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/auth_api
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. Make sure MongoDB is running on your system

5. Start the server:
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication Routes

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "identifier": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <jwt_token>
```

### Protected Routes

#### Access Protected Resource
```http
GET /api/protected
Authorization: Bearer <jwt_token>
```

#### Update User Profile
```http
PUT /api/user/profile
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "username": "new_username",
  "email": "new@example.com"
}
```

#### Get All Users (Admin Only)
```http
GET /api/admin/users?page=1&limit=10
Authorization: Bearer <admin_jwt_token>
```

### Health Check
```http
GET /api/health
```

## Response Format

All API responses follow this structure:

```json
{
  "success": true/false,
  "message": "Response message",
  "data": {
    // Response data
  }
}
```

## Security Features

- **Rate Limiting**: Prevents brute force attacks
- **Password Hashing**: Uses bcrypt with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **CORS Protection**: Configurable cross-origin requests
- **Helmet**: Security headers for protection
- **Input Validation**: Mongoose schema validation
- **Error Handling**: Comprehensive error responses

## Testing the API

You can test the API using tools like Postman, cURL, or any HTTP client:

1. **Register a new user** using `/api/auth/register`
2. **Login** with the credentials using `/api/auth/login`
3. **Copy the JWT token** from the login response
4. **Access protected routes** by including the token in the Authorization header

Example with cURL:
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier":"test@example.com","password":"password123"}'

# Access protected route
curl -X GET http://localhost:5000/api/protected \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/auth_api` |
| `PORT` | Server port | `5000` |
| `JWT_SECRET` | Secret key for JWT signing | Required |
| `JWT_EXPIRE` | JWT expiration time | `7d` |
| `NODE_ENV` | Environment mode | `development` |

## Production Considerations

- Change the JWT secret to a strong, random string
- Use a production-grade MongoDB service
- Enable HTTPS in production
- Configure proper CORS origins
- Set up logging and monitoring
- Use environment-specific configuration files
- Implement password complexity requirements
- Add email verification for registration

## License

MIT License