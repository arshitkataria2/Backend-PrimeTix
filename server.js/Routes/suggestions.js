const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

router.get('/suggestions', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'Suggestions.html'));
});

router.post('/suggestions', (req, res) => {
    const { name, email, age, suggestions } = req.body;
    console.log(`Suggestion Received: Name: ${name}, Email: ${email}, Age: ${age}, Suggestion: ${suggestions}`);
    insertData('suggestions', { name, email, age, suggestions });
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

module.exports = router;