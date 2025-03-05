const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/booking.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'booking_seats.html'));

});

module.exports = router;