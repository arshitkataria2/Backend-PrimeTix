const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/movie5.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'movie5.html'));
});

module.exports = router;