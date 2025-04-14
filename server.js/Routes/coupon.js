const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

const couponScript = () => {
    return `function isEmailValid(email) {
    return email.includes('@');
}

function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const tncChecked = document.querySelector("input[name='tnc']:checked");

    let valid = true;


    if (!name.trim()) {
        document.getElementById("name-error").textContent = "Name is required.";
        valid = false;
    } else {
        document.getElementById("name-error").textContent = "";
    }

    if (!isEmailValid(email)) {
        document.getElementById("email-error").textContent = "Please enter a valid email address.";
        valid = false;
    } else {
        document.getElementById("email-error").textContent = "";
    }

    if (!tncChecked) {
        document.getElementById("tnc-error").textContent = "You must accept the Terms and Conditions.";
        valid = false;
    } else {
        document.getElementById("tnc-error").textContent = "";
    }

    return valid;
}


document.getElementById("getCouponButton").addEventListener("click", function() {

    if (!validateForm()) {
 
        console.log("Form is invalid");
    } else {

        window.location.href = '/scratchcard'; 
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const mostLiked = document.getElementById("flight").value;


        const formData = new URLSearchParams();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('mostLike', mostLiked);

      
        fetch('/coupon', {
            method: 'POST',
            body: formData
        })
    }
});
    `;};
    
router.get('/coupon', (req, res) => {
    res.render('coupon', { couponScript: couponScript() });
});

router.post('/coupon', (req, res) => {
    const { name, email, mostLike } = req.body;
    console.log('Coupon form submitted:', { name, email, mostLike });
    insertData('coupon', { name: req.body.name, email: req.body.email, mostLike: req.body.mostLike });
    res.sendStatus(200);
});

module.exports = router;