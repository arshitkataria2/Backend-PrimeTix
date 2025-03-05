const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

router.get('/membership', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'membership.html'));
});

router.post('/membership-got', (req, res) => {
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

module.exports = router;