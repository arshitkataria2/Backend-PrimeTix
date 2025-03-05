const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

router.get('/coupon', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'Suggestions.html'));
});
router.post('/coupon', (req, res) => {
    const { name, email, mostLike } = req.body;
    console.log('Coupon form submitted:', { name, email, mostLike });
    insertData('coupon', { name: req.body.name, email: req.body.email, mostLike: req.body.mostLike });
    res.sendStatus(200);
});

module.exports = router;