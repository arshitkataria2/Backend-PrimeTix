const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'pass123',
    database: 'primetix_backend'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connected to MySQL');
    createTables();
});

function createTables() {
    const tables = {
        feedback: `CREATE TABLE IF NOT EXISTS feedback (
            id INT AUTO_INCREMENT PRIMARY KEY,
            message TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        coupon: `CREATE TABLE IF NOT EXISTS coupon (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255),
            mostLike VARCHAR(255),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        profilemaker: `CREATE TABLE IF NOT EXISTS profilemaker (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        application_data: `CREATE TABLE IF NOT EXISTS application_data (
        id INT AUTO_INCREMENT PRIMARY KEY,
        firstname VARCHAR(255),
        lastname VARCHAR(255),
        email VARCHAR(255),
        phone VARCHAR(255),
        gender VARCHAR(255),
        areacode VARCHAR(50),
        position VARCHAR(255),
        dob DATE,
        address VARCHAR(255),
        address2 VARCHAR(255),
        message TEXT,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        membership_plans: `CREATE TABLE IF NOT EXISTS membership_plans (
            id INT AUTO_INCREMENT PRIMARY KEY,
            plan VARCHAR(255),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        suggestions: `CREATE TABLE IF NOT EXISTS suggestions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255),
            age INT,
            suggestions TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        survey: `CREATE TABLE IF NOT EXISTS survey (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255),
            age INT,
            gender VARCHAR(50),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        genre: `CREATE TABLE IF NOT EXISTS genre (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255),
            age INT,
            gender VARCHAR(50),
            mostLike VARCHAR(255),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        signup: `CREATE TABLE IF NOT EXISTS signup (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255),
            password VARCHAR(255),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,

    };

    for (let table in tables) {
        db.query(tables[table], err => {
            if (err) console.error(`Error creating ${table}:`, err);
        });
    }
}

function insertData(table, data) {
    db.query(`INSERT INTO ${table} SET ?`, data, err => {
        if (err) console.error(`Error inserting into ${table}:`, err);
    });
    
}
module.exports = { db, insertData };
