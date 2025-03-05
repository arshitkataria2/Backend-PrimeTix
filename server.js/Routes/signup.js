const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

router.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'signup.html'));
});

router.post('/signup', (req, res) => {
    const { email, password } = req.body;
    insertData('signup', { email, password });
    res.sendStatus(200);
});

module.exports = router;
