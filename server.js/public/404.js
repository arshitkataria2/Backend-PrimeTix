const BLACKLISTED_KEY_CODES = [38,40,37,39,18,20,17,16,9,27,144];

const COMMANDS = {
    "help":
        'The page you want to visit does not exist, or it may have been deleted, or the wrong address was entered. To see the commands, enter the word <span class=\"red\"> commands</span>',
    "exit":
        "",
    "report":
        "<span class='green'>This page report has been successfully sent to support.</span>",
    "commands":
        "List of commands: <span class=\"red\"> help</span> , <span class=\"red\"> report</span> ,<span class=\"red\"> exit</span>\n",
    "cls":
        ""
};

let userInput
let terminalOutput
let Terminal
let Keyboard
const app = () => {
    userInput = document.getElementById("userInput");
    terminalOutput = document.getElementById("code");
    Terminal = document.getElementById("Terminal");
    Keyboard = document.getElementById("Keyboard");
    Keyboard.focus();
    if (screen.width < 991){
        Keyboard.addEventListener("keyup", key);
    }
    else{
        document.addEventListener('keypress', key);
    }
    document.addEventListener("keydown", backSpace);
};


const execute = function executeCommand(input) {
    let output;

    if (input.length === 0) {
        return;
    }
  
    if (!COMMANDS.hasOwnProperty(input)) {
        output = `<p>The command entered is not correct</p>`;
    }

    else if (input === "cls") {
        terminalOutput.innerHTML = "";
        return;
    }
 
    else if (input === "close" || input === "exit") {
        return;
    }
 
    else if (input === "report") {
        terminalOutput.innerHTML = `${
            terminalOutput.innerHTML
        }<p>${COMMANDS[input]}</p>`;

        return;
    }
  
    else {
        output = COMMANDS[input];
    }

    terminalOutput.innerHTML = `${
        terminalOutput.innerHTML
    }<p class="out_code">${output}</p>`;
    Terminal.scrollTop = terminalOutput.scrollHeight;
};
let str = '';

const key = function keyEvent(event) {
    let currentKey = event.key;
    Keyboard.focus();
    Keyboard.innerHTML = event.target.value;
    if (BLACKLISTED_KEY_CODES.includes(event.keyCode)) {
        return
    }
    if (!currentKey || currentKey === "Unidentified" || screen.width < 991) {
        currentKey = event.target.value;
    }
    if (event.key === "Enter") {
        execute(userInput.innerHTML);
        userInput.innerHTML = "";
        currentKey = "";
        event.target.value = "";
        str = '';
    }
    else{
        if(screen.width < 991){
            str = currentKey;
        }else{
            str += currentKey;
        }
        event.preventDefault();
        userInput.innerHTML = str;
    }
}

const backSpace = function backSpace(e){

    if (e.keyCode === 8) {
        userInput.innerHTML = userInput.innerHTML.slice(
            0,
            userInput.innerHTML.length - 1
        );
        str = str.slice(
            0,
            str.length - 1
        );
    }
}

const BTNS = function MenuBTN(t) {
    switch (t) {
        case "max":
            if (document.getElementById("body").className !== "max") {
                document.getElementById("body").className = "max";
            } else {
                document.getElementById("body").className = "";
            }
            break;
        case "min":
            if (document.getElementById("body").className === "max") {
                document.getElementById("body").className = "max min";
            } else if (document.getElementById("body").className !== "max") {
                document.getElementById("body").className = "min";
            }
            break;
        case "re":
            if (document.getElementById("body").className === "max min") {
                document.getElementById("body").className = "max";
            }
            if (document.getElementById("body").className === "min") {
                document.getElementById("body").className = "";
            }
            break;
    }
};

document.addEventListener("DOMContentLoaded", app);