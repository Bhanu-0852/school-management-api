const express = require('express');
require('dotenv').config();
require('./config/db'); // Initializes the database connection

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON
app.use(express.json());

// Import and use your separated routes
const schoolRoutes = require('./routes/schoolRoutes');
app.use('/api', schoolRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});