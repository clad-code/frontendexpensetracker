require('dotenv').config()
const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: process.env.DBHOST,
    user: process.env.DBROOT,
    password: process.env.DBPASSWORD,
    database: process.env.DBNAME,
    waitForConnections: true,
    connectionLimit: 10
});


module.exports = db;