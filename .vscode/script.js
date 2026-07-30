/* ==========================================
   CALCULATOR STATE
========================================== */

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;
let hasError = false;

/* ==========================================
   DOM ELEMENTS
========================================== */

const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");

const buttons = document.querySelectorAll("button");

/* ==========================================
   UPDATE DISPLAY
========================================== */

function updateDisplay() {

    resultDisplay.textContent = currentInput;

    if (previousInput && operator) {

        let symbol = operator;

        if (operator === "*") symbol = "×";
        if (operator === "/") symbol = "÷";

        expressionDisplay.textContent =
            `${previousInput} ${symbol}`;

    } else {

        expressionDisplay.textContent = "";

    }

    if (currentInput.length > 10) {

        resultDisplay.style.fontSize = "30px";

    } else {

        resultDisplay.style.fontSize = "42px";

    }

}

/* ==========================================
   RESET
========================================== */

function clearCalculator() {

    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldResetDisplay = false;
    hasError = false;

    updateDisplay();

}

/* ==========================================
   BACKSPACE
========================================== */

function backspace() {

    if (hasError) return;

    if (shouldResetDisplay) return;

    currentInput = currentInput.slice(0, -1);

    if (currentInput === "") {

        currentInput = "0";

    }

    updateDisplay();

}

/* ==========================================
   APPEND NUMBER
========================================== */

function appendNumber(number) {

    if (hasError) return;

    if (shouldResetDisplay) {

        currentInput = "";

        shouldResetDisplay = false;

    }

    if (currentInput === "0") {

        currentInput = "";

    }

    currentInput += number;

    updateDisplay();

}

/* ==========================================
   DECIMAL
========================================== */

function appendDecimal() {

    if (hasError) return;

    if (shouldResetDisplay) {

        currentInput = "0";

        shouldResetDisplay = false;

    }

    if (currentInput.includes(".")) return;

    currentInput += ".";

    updateDisplay();

}

/* ==========================================
   CALCULATE
========================================== */

function calculate(a, operator, b) {

    a = parseFloat(a);
    b = parseFloat(b);

    switch (operator) {

        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":

            if (b === 0) {

                return "Error";

            }

            return a / b;

        default:
            return b;

    }

}