const express = require('express');
const path = require('path');
const router = express.Router();

function scratchCardImage() {
    return `<img src="https://i.gifer.com/origin/1a/1af8d3b487b77085d5288814f151e1de_w200.gif" alt="Scratch loading" />`;
}

function scratchCardScript() {
    return `
 console.log('connected')

let canvas = document.getElementById("scratch");
let context = canvas.getContext("2d");

const init = () => {
    let gradientColor = context.createLinearGradient(0, 0, 135, 135);
    gradientColor.addColorStop(0, "#267cee");
    gradientColor.addColorStop(1, "#6414e9");
    context.fillStyle = gradientColor;
    context.fillRect(0, 0, 200, 200);
    context.font = "bold 14px Tahoma";
    context.fillStyle = "#fff";
    context.textAlign = "center";
    context.fillText("Scratch & Win", 100, 40);
    context.font = "9px Tahoma";
    context.fillText("100% Guaranteed Offer", 100, 180);
    let img = new Image();
    img.onload = function () {
        context.drawImage(img, 50, 50, 100, 100);
    };
    img.src = "https://img.icons8.com/?size=512&id=12191&format=png";
};


let mouseX = 0;
let mouseY = 0;
let isDragged = false;


let events = {
    mouse: {
        down: "mousedown",
        move: "mousemove",
        up: "mouseup",
    },
    touch: {
        down: "touchstart",
        move: "touchmove",
        up: "touchend",
    },
};

let deviceType = "";


const isTouchDevice = () => {
    try {
      
        document.createEvent("TouchEvent");
        deviceType = "touch";
        return true;
    } catch (e) {
        deviceType = "mouse";
        return false;
    }
};


let rectLeft = canvas.getBoundingClientRect().left;
let rectTop = canvas.getBoundingClientRect().top;


const getXY = (e) => {
    mouseX = (!isTouchDevice() ? e.pageX : e.touches[0].pageX) - rectLeft;
    mouseY = (!isTouchDevice() ? e.pageY : e.touches[0].pageY) - rectTop;
};

isTouchDevice();

canvas.addEventListener(events[deviceType].down, (event) => {
    isDragged = true;
  
    getXY(event);
    scratch(mouseX, mouseY);
});

canvas.addEventListener(events[deviceType].move, (event) => {
    if (!isTouchDevice()) {
        event.preventDefault();
    }
    if (isDragged) {
        getXY(event);
        scratch(mouseX, mouseY);
    }
});


canvas.addEventListener(events[deviceType].up, () => {
    isDragged = false;
});


canvas.addEventListener("mouseleave", () => {
    isDragged = false;
});

const scratch = (x, y) => {

    context.globalCompositeOperation = "destination-out";
    context.beginPath();
   
    context.arc(x, y, 40, 0, 2 * Math.PI);
    context.fill();
};

window.onload = init();

let clickCount = 0;
let h3Element = document.querySelector("h3");

canvas.addEventListener("click", () => {
    clickCount++;
    if (clickCount === 2) {
        let h3Text = document.querySelector("h3").textContent;
        h3Element.classList.add("copied");
        navigator.clipboard.writeText(h3Text);
        let popup = document.createElement("div");
        popup.innerText = "Text copied to clipboard!";
        popup.style.position = "fixed";
        popup.style.top = "50%";
        popup.style.left = "0";
        popup.style.padding = "10px";
        popup.style.background = "#333";
        popup.style.color = "#fff";
        popup.style.transform = "translateX(-100%)";
        popup.style.transition = "transform 0.5s ease-out";
        document.body.appendChild(popup);
        setTimeout(() => {
            popup.style.transform = "translateX(0)";
        }, 100);
        setTimeout(() => {
            popup.style.transform = "translateX(-100%)";
            clickCount = 0;
            setTimeout(() => {
                window.location.href = '/';
            }, 2000); 
        }, 3000);
    }
});
    `;
}

router.get('/scratchcard', (req, res) => {
    res.render('scratchcard', {
        page: 'scratchcard',
        scratchCardScript: scratchCardScript(),
        scratchCardImage: scratchCardImage()
    });
    console.log('Serving scratch card');
});

module.exports = router;
