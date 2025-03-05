const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const app = express();
const mysql = require('mysql2');
const port = 8080;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use(helmet());
app.use(cookieParser());
app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100,
        message: 'Too many requests, please try again later.',
    })
);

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
            name VARCHAR(255),
            email VARCHAR(255),
            phone VARCHAR(255),
            resume TEXT,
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
            Liked VARCHAR(255),
            Discoverd VARCHAR(255),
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


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/movie1.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'movie1.html'));
});

app.get('/movie2.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'movie2.html'));
});

app.get('/movie3.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'movie3.html'));
});

app.get('/movie4.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'movie4.html'));
});

app.get('/movie5.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'movie5.html'));
});

app.get('/booking.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'booking_seats.html'));
});

app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});

app.get('/survey', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'survey.html'));
});

app.get('/genre', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'Genre.html'));
});

app.get('/coupon', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'coupon.html'));
});

app.get('/scratchcard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'scratchcard.html'));
    console.log('Serving scratch card');
});

app.get('/membership', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'membership.html'));
});

app.get('/profilemaker', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'profilemaker.html'));
});

app.get('/suggestions', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'suggestions.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});
app.get('/apply', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'apply.html'));
});
app.get('/feedback', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'feedback.html'));
});

app.post('/submit-feedback', (req, res) => {
    const feedback = req.body.feedback;
    console.log('Feedback received:', feedback);
    insertData('feedback', { message: req.body.feedback });
    res.json({ message: 'Thank you for your feedback!', feedback });
});

app.post('/coupon', (req, res) => {
    const { name, email, mostLike } = req.body;
    console.log('Coupon form submitted:', { name, email, mostLike });
    insertData('coupon', { name: req.body.name, email: req.body.email, mostLike: req.body.mostLike });
    res.sendStatus(200);
});

app.post('/profilemaker', (req, res) => {
    const { name, email } = req.body;
    console.log(`Profile Made: Name: ${name}, Email: ${email}`);
    insertData('profilemaker', { name: req.body.name, email: req.body.email });
    res.send('Profile created successfully');
});
app.post('/signup', (req, res) => {
    const { email, password } = req.body;
    insertData('signup', { email: req.body.email, password: req.body.password });
    res.sendStatus(200);
});



app.post('/submit-application', (req, res) => {
    const applicantDetails = req.body;
    console.log('Received Application:', applicantDetails);
    insertData('application_data', req.body.applicantDetails);
    res.send(`
        <html>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <head>
                <title>Thank You</title>
                <script type="text/javascript">
                    setTimeout(function() {
                        window.location.href = '/';
                    }, 5000); // Redirect after 5 seconds
                </script>
            </head>
            <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                <div style="color: #fff; margin-top: 100px;">
                    <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                    <strong style="font-size: 24px;">Thank You! For Applying</strong>
                    <br>
                    <p style="font-size: 18px; color: white;">We will let you know soon about your job.</p>
                </div>
            </body>
        </html>
    `);
});

app.post('/membership-got', (req, res) => {
    const selectedPlan = req.body.plan;
    console.log(`Membership Purchased: ${selectedPlan}`);
    insertData('membership_plans', { plan: req.body.selectedPlan });

    res.send(`
        <html>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <head>
                <title>Thank You</title>
                <script type="text/javascript">
                    setTimeout(function() {
                        window.location.href = '/';
                    }, 5000); // Redirect after 5 seconds
                </script>
            </head>
            <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                <div style="color: #fff; margin-top: 100px;">
                    <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                    <strong style="font-size: 24px;">Thank You! For Purchasing Our Membership Plan</strong>
                    <br>
                    <p style="font-size: 18px; color: white;">Your Selected Plan is ${selectedPlan}</p>
                </div>
            </body>
        </html>
    `);
});

app.post('/suggestions', (req, res) => {
    const { name, email, age, suggestions } = req.body;
    console.log('Feedback submitted:', { name, email, age, suggestions });
    insertData('suggestions', {name: req.body.name, email: req.body.email, age: req.body.age, suggestions: req.body.suggestions});
    res.send(`
        <html>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <head>
                <title>Thank You</title>
                <script type="text/javascript">
                    setTimeout(function() {
                        window.location.href = '/';
                    }, 5000); // Redirect after 5 seconds
                </script>
            </head>
            <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                <div style="color: #fff; margin-top: 100px;">
                    <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                    <strong style="font-size: 24px;">Thank You! For your Suggestions</strong>
                    <br>
                    <p style="font-size: 18px; color: white;">Your suggestions are valuable to us.</p>
                </div>
            </body>
        </html>
    `);
});

app.post('/submit-survey', (req, res) => {
    const { name, email, age, gender, Liked, Discovered } = req.body;
    console.log('Survey submitted:', { name, email, age, gender, Liked, Discovered });
    insertData('survey', {name: req.body.name, email: req.body.email, age: req.body.age, gender: req.body.gender, Liked: req.body.Liked, discovered: req.body.Discovered});
    res.send(`
        <html>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <head>
                <title>Thank You</title>
                <script type="text/javascript">
                    setTimeout(function() {
                        window.location.href = '/';
                    }, 5000); // Redirect after 5 seconds
                </script>
            </head>
            <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                <div style="color: #fff; margin-top: 100px;">
                    <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                    <strong style="font-size: 24px;">Thank You! For Submitting the Survey</strong>
                    <br>
                    <p style="font-size: 18px; color: white;">Your feedback is valuable to us.</p>
                </div>
            </body>
        </html>
    `);
});

app.post('/submit-genre', (req, res) => {
    const { name, email, age, gender, mostLike } = req.body;
    console.log('Genre Selected:', { name, email, age, gender, mostLike });
    insertData('genre', {name: req.body.name, email: req.body.email, age: req.body.age, gender: req.body.gender, mostLike: req.body.mostLike});

    res.send(`
        <html>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <head>
                <title>Thank You</title>
                <script type="text/javascript">
                    setTimeout(function() {
                        window.location.href = '/';
                    }, 5000); // Redirect after 5 seconds
                </script>
            </head>
            <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                <div style="color: #fff; margin-top: 100px;">
                    <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                    <strong style="font-size: 24px;">Thank You!</strong>
                    <br>
                    <p style="font-size: 18px; color: white;">Your selected Genre is ${mostLike} you will see movies related to this Genre </p>
                </div>
            </body>
        </html>
    `);
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});