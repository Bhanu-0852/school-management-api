const pool = require('../config/db');

/**
 * Helper function: Haversine Formula to calculate distance between two points in Kilometers.
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371; // Earth's radius in kilometers

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

/**
 * POST /addSchool
 * Validates and adds a new school to the database.
 */
const addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;

        // 1. Validation: Ensure all fields are present and not empty
        if (!name || !address || latitude === undefined || longitude === undefined) {
            return res.status(400).json({ error: "All fields (name, address, latitude, longitude) are required." });
        }

        // 2. Validation: Correct data types
        if (typeof name !== 'string' || typeof address !== 'string') {
            return res.status(400).json({ error: "Name and Address must be strings." });
        }

        const latNum = parseFloat(latitude);
        const lonNum = parseFloat(longitude);

        if (isNaN(latNum) || isNaN(lonNum)) {
            return res.status(400).json({ error: "Latitude and Longitude must be valid numbers." });
        }

        // 3. Validation: Logical coordinate ranges
        if (latNum < -90 || latNum > 90 || lonNum < -180 || lonNum > 180) {
            return res.status(400).json({ error: "Invalid coordinates. Latitude must be -90 to 90, Longitude -180 to 180." });
        }

        const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
        const [result] = await pool.execute(query, [name, address, latNum, lonNum]);

        res.status(201).json({ 
            message: 'School added successfully', 
            schoolId: result.insertId 
        });

    } catch (error) {
        console.error('Database Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

/**
 * GET /listSchools
 * Fetches all schools and sorts them by proximity to the user's location.
 */
const listSchools = async (req, res) => {
    try {
        const userLat = parseFloat(req.query.latitude);
        const userLon = parseFloat(req.query.longitude);

        // Validation for query parameters
        if (isNaN(userLat) || isNaN(userLon)) {
            return res.status(400).json({ error: "Valid user latitude and longitude are required as query parameters." });
        }

        // 1. Fetch all schools from the database
        const [schools] = await pool.execute('SELECT * FROM schools');

        // 2. Calculate distance for each school
        const schoolsWithDistance = schools.map(school => {
            const distance = calculateDistance(userLat, userLon, school.latitude, school.longitude);
            return { ...school, distance };
        });

        // 3. Sort by distance (Ascending - closest first)
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);

        res.status(200).json(schoolsWithDistance);

    } catch (error) {
        console.error('Database Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = { addSchool, listSchools };