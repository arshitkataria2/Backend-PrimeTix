const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

router.get('/profilemaker', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'profilemaker.html'));
});
router.post('/profilemaker', (req, res) => {
    const { name, email } = req.body;
    console.log(`Profile Made: Name: ${name}, Email: ${email}`);
    insertData('profilemaker', { name: req.body.name, email: req.body.email });
});

module.exports = router;