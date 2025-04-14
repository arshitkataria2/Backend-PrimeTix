const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

function profilemakerImage() {
    return `<img src="profile-icon.jpg" alt="Profile Image">`;
}

const generateProfileScript = () => {
    return `
function generateProfile(event) {
    event.preventDefault(); 

    const formData = new FormData(document.getElementById('survey-form'));
    const formObject = {};

    formData.forEach((value, key) => {
        formObject[key] = value;
    });
    const formUrlEncoded = new URLSearchParams(formObject).toString();

    fetch('/profilemaker', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded', 
        },
        body: formUrlEncoded 
    })
    .then(response => response.json())  
    .then(data => {
        document.getElementById('profile-name').textContent = data.name || "Not provided";
        document.getElementById('profile-email').textContent = data.email || "Not provided";
        document.getElementById('profile-age').textContent = data.age || "Not provided";
        document.getElementById('profile-gender').textContent = data.gender || "Not specified";
        document.getElementById('profile-location').textContent = data.location || "Not provided";
        document.getElementById('profile-genre').textContent = data.mostLike || "Not selected";
        document.getElementById('profile-about').textContent = data.about || "Not provided";

        document.getElementById('survey-form').style.display = 'none';
        document.getElementById('profile-wrapper').style.display = 'block';
        document.getElementById('title').style.display = 'none';
        document.body.style.overflow = 'hidden';
    });

    setTimeout(() => {
        document.getElementById('profile-name').textContent = formObject.name;
        document.getElementById('profile-email').textContent = formObject.email;
        document.getElementById('profile-age').textContent = formObject.age;
        document.getElementById('profile-gender').textContent = formObject.gender;
        document.getElementById('profile-location').textContent = formObject.location;
        document.getElementById('profile-genre').textContent = formObject.mostLike;
        document.getElementById('profile-about').textContent = formObject.about;

        document.getElementById('survey-form').style.display = 'none';
        document.getElementById('profile-wrapper').style.display = 'block';
        document.getElementById('title').style.display = 'none';
        document.body.style.overflow = 'hidden';
    }, 100); 
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('survey-form');
    if (form) {
        form.addEventListener('submit', generateProfile);
    }
});
    `;
};

router.get('/profilemaker', (req, res) => {
    res.render('profilemaker', {
        page: 'profilemaker',
        generateProfileScript: generateProfileScript(),
        profilemakerImage: profilemakerImage()
    });
});

router.post('/profilemaker', (req, res) => {
    const { name, email } = req.body;
    console.log(`Profile Made: Name: ${name}, Email: ${email}`);
    insertData('profilemaker', { name: req.body.name, email: req.body.email });
});

module.exports = router;