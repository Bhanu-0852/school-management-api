const mysql = require('mysql2/promise');
require('dotenv').config();

async function createTable() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            ssl: { rejectUnauthorized: false }
        });

        console.log("Connected to Aiven!");

        const sql = `
            CREATE TABLE IF NOT EXISTS schools (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                address VARCHAR(255) NOT NULL,
                latitude FLOAT(10, 6) NOT NULL,
                longitude FLOAT(10, 6) NOT NULL
            );
        `;

        await connection.query(sql);
        console.log("✅ Success: 'schools' table is created and ready!");
        process.exit();
    } catch (err) {
        console.error("❌ Error:", err.message);
        process.exit(1);
    }
}

createTable();