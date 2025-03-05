const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/movie1.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'movie1.html'));
});

module.exports = router;