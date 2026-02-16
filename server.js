const express = require('express');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const cors = require('cors');
const bodyParser = require('body-parser');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Import mock database (users)
const users = require('./users');

// Import middleware
const authenticateToken = require('./middleware/auth');

// Middleware
app.use(cors({
    origin: "*"
})); // Allow cross-origin requests

// Parse application/json
app.use(bodyParser.json());

// Parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// ------------------------------------------------------------------
// 1. Login API
// Route: POST /api/login
// Description: Authenticate user and return a JWT token
// ------------------------------------------------------------------
app.post('/api/login', (req, res) => {
    // 1. Get credentials from request body
    const { email, password } = req.body;

    // 2. Validate user exists and password is correct
    // (Note: In a real app, use bcrypt to compare hashed passwords)
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 3. Create JWT token
    // Payload can include user ID, role, etc. Do not include sensitive data like password.
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role }, 
        process.env.JWT_SECRET,
        { expiresIn: '1h' } // Token expires in 1 hour
    );

    // 4. Send token back to client
    res.json({ 
        message: 'Login successful', 
        token: token,
        user: { // Optional: send basic user info too
            id: user.id,
            username: user.username,
            email: user.email
        }
    });
});

// ------------------------------------------------------------------
// 2. Get Logged In User Data API (Protected)
// Route: GET /api/me
// Description: Get details of the currently authenticated user
// Middleware: authenticateToken ensures only logged-in users access this
// ------------------------------------------------------------------
app.get('/api/me', authenticateToken, (req, res) => {
    // req.user contains the decoded token payload (set by authenticateToken middleware)
    const userId = req.user.id;

    // Fetch the full user details from the database using the ID from the token
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    // Exclude password from the response
    const { password, ...userWithoutPassword } = user;

    res.json(userWithoutPassword);
});

// ------------------------------------------------------------------
// 3. Example of another Protected Endpoint
// Route: GET /api/protected-data
// Description: Returns data only accessible to authenticated users
// ------------------------------------------------------------------
app.get('/api/protected-data', authenticateToken, (req, res) => {
    res.json({ 
        message: 'This is protected data.', 
        user: req.user 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Test with POST /api/login and GET /api/me`);
});
