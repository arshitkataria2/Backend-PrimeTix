const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

router.get('/feedback', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'feedback.html'));

});
router.post('/submit-feedback', (req, res) => {
    const feedback = req.body.feedback;
    console.log('Feedback received:', feedback);
    insertData('feedback', { message: req.body.feedback });
    res.json({ message: 'Thank you for your feedback!', feedback });
});

module.exports = router;