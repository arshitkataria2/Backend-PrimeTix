const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/movie2.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'movie2.html'));
});

module.exports = router;