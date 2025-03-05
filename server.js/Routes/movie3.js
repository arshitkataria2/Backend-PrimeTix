const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/movie3.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'movie3.html'));
});

module.exports = router;