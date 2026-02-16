# Practical API Project

This is a Node.js/Express project demonstrating secure authentication APIs as requested.

## Features
- **Login API**: Validates credentials and returns a JWT token.
- **Protected Routes**: Access to user data and other resources is restricted to logged-in users.
- **Middleware**: `authenticateToken` middleware ensures only valid requests pass through.

## Setup
1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the server:
    ```bash
    npm run dev
    ```

## API Endpoints

### 1. Login
- **URL**: `/api/login`
- **Method**: `POST`
- **Body**:
    ```json
    {
        "email": "test@example.com",
        "password": "password123"
    }
    ```
- **Response**: Returns a JWT token.

### 2. Get User Profile (Protected)
- **URL**: `/api/me`
- **Method**: `GET`
- **Headers**:
    - `Authorization`: `Bearer <YOUR_TOKEN>`
- **Response**: Returns the logged-in user's details (excluding password).

### 3. Protected Data (Example)
- **URL**: `/api/protected-data`
- **Method**: `GET`
- **Headers**:
    - `Authorization`: `Bearer <YOUR_TOKEN>`

## Testing
You can use Postman or the VS Code "REST Client" extension with the `requests.http` file included in this project.
