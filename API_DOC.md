# Authentication API Documentation

## Base URL

https://practical-tih9.onrender.com

---

# Authentication Flow

1. Send credentials to `/api/login`
2. Receive JWT token
3. Store token on frontend
4. Send token in `Authorization` header for protected routes

Header format:

Authorization: Bearer <your_token>

---

# Endpoints

---

## 1. Login

POST /api/login

### Headers
Content-Type: application/json

### Request Body
{
  "email": "test@example.com",
  "password": "password123"
}

### Success Response (200)
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  }
}

### Error Response (401)
{
  "message": "Invalid email or password"
}

---

## 2. Get Current User (Protected)

GET /api/me

### Required Header
Authorization: Bearer <jwt_token>

### Success Response (200)
{
  "id": 1,
  "username": "testuser",
  "email": "test@example.com",
  "role": "user"
}

### Possible Errors
401 - Token missing
403 - Invalid or expired token
404 - User not found

---

## 3. Protected Data (Protected)

GET /api/protected-data

### Required Header
Authorization: Bearer <jwt_token>

### Success Response
{
  "message": "This is protected data.",
  "user": {
    "id": 1,
    "email": "test@example.com",
    "role": "user"
  }
}

---

# Test Credentials

{
  "email": "test@example.com",
  "password": "password123"
}

---

# Notes

- Token expires in 1 hour
- Always send token in Authorization header
- All POST requests must use Content-Type: application/json
- API returns JSON responses
