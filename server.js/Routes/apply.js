const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 


router.get('/apply', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'apply.html'));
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

module.exports = router;