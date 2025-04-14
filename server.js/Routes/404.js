const express = require('express');
const router = express.Router();

const ErrorPageScript = () => {
  return `
  console.log("ErrorPageScript loaded");

  const COMMANDS = {
    "help": "The page you want to visit does not exist, or it may have been deleted, or the wrong address was entered. To see the commands, enter the word <span class=\\"red\\">commands</span>",
    "exit": "",
    "report": "<span class='green'>This page report has been successfully sent to support.</span>",
    "commands": "List of commands: <span class=\\"red\\">help</span>, <span class=\\"red\\">report</span>, <span class=\\"red\\">exit</span>",
    "cls": ""
  };

  let userInput, terminalOutput, Terminal, Keyboard;

  const app = () => {
    console.log("DOM fully loaded, running app()");

    userInput = document.getElementById("userInput");
    terminalOutput = document.getElementById("code");
    Terminal = document.getElementById("Terminal");
    Keyboard = document.getElementById("Keyboard");

    console.log("userInput:", userInput);
    console.log("terminalOutput:", terminalOutput);
    console.log("Terminal:", Terminal);
    console.log("Keyboard:", Keyboard);

    if (!Keyboard) {
      console.error("Keyboard element not found!");
      return;
    }

    Keyboard.focus();
    console.log("Keyboard focused");

    Keyboard.addEventListener("input", function() {
      console.log("Input event:", Keyboard.value);
      userInput.innerText = Keyboard.value;
    });

    // Listen for keydown events to catch Enter key.
    Keyboard.addEventListener("keydown", function(e) {
      console.log("Keydown event:", e.key);
      if (e.key === "Enter") {
        e.preventDefault(); // Prevent newline.
        const input = Keyboard.value.trim();
        console.log("Enter pressed. Input:", input);
        executeCommand(input);
        // Clear the input.
        Keyboard.value = "";
        userInput.innerText = "";
      }
    });

    Terminal.addEventListener("click", function() {
      console.log("Terminal clicked. Refocusing Keyboard.");
      Keyboard.focus();
    });
  };

  const executeCommand = (input) => {
    console.log("Executing command:", input);
    let output = "";
    if (input.length === 0) {
      console.log("Empty input, returning.");
      return;
    }
  
    if (!COMMANDS.hasOwnProperty(input)) {
      output = "<p>The command entered is not correct</p>";
      console.log("Unrecognized command.");
    } else if (input === "cls") {
      terminalOutput.innerHTML = "";
      console.log("Cleared terminal output.");
      return;
    } else if (input === "close" || input === "exit") {
    window.location.href = "http://localhost:8080/login";
    return;
    } else if (input === "report") {
      terminalOutput.innerHTML += \`<p>\${COMMANDS[input]}</p>\`;
      console.log("Report command executed.");
      return;
    } else {
      output = COMMANDS[input];
      console.log("Recognized command, output:", output);
    }
  
    terminalOutput.innerHTML += \`<p class="out_code">\${output}</p>\`;
    Terminal.scrollTop = terminalOutput.scrollHeight;
    console.log("Terminal output updated.");
  };

  document.addEventListener("DOMContentLoaded", app);

  `;
};

router.use((req, res) => {
  res.status(404).render('404', {
    page: '404',
    ErrorPageScript: ErrorPageScript()
  });
});

module.exports = router;
