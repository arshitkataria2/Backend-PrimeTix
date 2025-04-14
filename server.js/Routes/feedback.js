const express = require('express');
const path = require('path');
const router = express.Router();
const { insertData } = require('./db'); 

const feedbackScript = () => {
    return `
      const ratings = document.querySelectorAll(".rating");
      const ratingsContainer = document.querySelector(".ratings-container");
      const sendBtn = document.querySelector("#send");
      const panel = document.querySelector("#panel");
      let selectedRating = null; 
      
      ratingsContainer.addEventListener("click", (e) => {
        removeActive();
        if (e.target.parentNode.classList.contains("rating")) {
          e.target.parentNode.classList.add("active");
          selectedRating = e.target.parentNode.querySelector("small").innerText;
        }
      });
  
      sendBtn.addEventListener("click", async () => {
        if (!selectedRating) {
          panel.innerHTML = "<p>Please select a rating before submitting feedback.</p>";
          return; 
        }
  
        try {
          const response = await fetch("/submit-feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ feedback: selectedRating }),
          });
  
          if (response.ok) {
            const data = await response.json();
            panel.innerHTML = \`
              <i class="fas fa-heart"></i>
              <strong>Thank You!</strong>
              <br> 
              <strong>Feedback: \${data.feedback}</strong>
              <p>We'll use your feedback to improve our customer support</p>
            \`;
  
            setTimeout(() => {
              window.location.href = "/";
            }, 3000);
          } else {
            panel.innerHTML = "<p>There was an error submitting your feedback. Please try again later.</p>";
          }
        } catch (error) {
          panel.innerHTML = \`<p>Unable to submit feedback: \${error.message}</p>\`;
        }
      });
  
      function removeActive() {
        ratings.forEach((rating) => rating.classList.remove("active"));
      }
    `;
  };
  

router.get('/feedback', (req, res) => {
    res.render('feedback', { feedbackScript: feedbackScript() });
});
        
router.post('/submit-feedback', (req, res) => {
    const feedback = req.body.feedback;
    console.log('Feedback received:', feedback);
    insertData('feedback', { message: req.body.feedback });
    res.json({ message: 'Thank you for your feedback!', feedback });
});

module.exports = router;