const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/movie4.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'movie4.html'));
});

module.exports = router;