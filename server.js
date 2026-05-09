const express = require('express');
require('dotenv').config();
require('./config/db'); // Initializes the database connection

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON
app.use(express.json());

// --- ADDED ROOT ROUTE ---
// This prevents the "Cannot GET /" error when someone clicks your Render link
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; padding-top: 50px;">
            <h1>🏫 School Management API is Live!</h1>
            <p>The backend is running successfully and connected to Aiven MySQL.</p>
            <hr style="width: 50%; margin: 20px auto;">
            <p><strong>Available Endpoints:</strong></p>
            <ul style="list-style: none; padding: 0;">
                <li>POST: <code>/api/addSchool</code></li>
                <li>GET: <code>/api/listSchools</code></li>
            </ul>
            <p>Use the <a href="https://bhanu-0852-5632969.postman.co/workspace/6563892d-fba6-40e9-8481-4ade33df7208/collection/54657427-34ffcbb4-c4ed-4499-adaa-1874c36924aa?action=share&source=copy-link&creator=54657427" target="_blank">Postman Collection</a> to test the logic.</p>
        </div>
    `);
});

// Import and use your separated routes
const schoolRoutes = require('./routes/schoolRoutes');
app.use('/api', schoolRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
