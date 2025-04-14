const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 


const genreScript = () => {
    return `function updateSelectedOption() {
        const selectElement = document.getElementById('option');
        const selectedOption = selectElement.options[selectElement.selectedIndex];
        selectElement.value = selectedOption.textContent;  
    }

      `;};

      router.get('/genre', (req, res) => {
        res.render('genre', { genreScript: genreScript() });
    });
    
router.post('/submit-genre', (req, res) => {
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

module.exports = router;