const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/scratchcard', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'scratchcard.html'));

    console.log('Serving scratch card');
});

module.exports = router;