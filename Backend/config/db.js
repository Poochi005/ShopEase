const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});


// Test MySQL connection
async function testDatabase() {
    try {

        const connection = await pool.getConnection();

        console.log("MySQL connected successfully!");
        console.log(`Database: ${process.env.DB_NAME}`);

        connection.release();

    } catch (error) {

        console.error("MySQL connection failed!");
        console.error(error.message);

    }
}

testDatabase();


module.exports = pool;