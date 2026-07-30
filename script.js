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
        expressionDisplay.textContent = `${previousInput} ${symbol}`;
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
    if (hasError || shouldResetDisplay) return;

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
   OPERATOR
========================================== */

function chooseOperator(newOperator) {
    if (hasError) return;

    if (operator !== null && !shouldResetDisplay) {
        evaluate();
    }

    operator = newOperator;
    previousInput = currentInput;
    shouldResetDisplay = true;
    updateDisplay();
}

/* ==========================================
   EVALUATE
========================================== */

function evaluate() {
    if (hasError || operator === null || shouldResetDisplay) return;

    const result = calculate(previousInput, operator, currentInput);

    if (result === "Error" || typeof result !== "number" || !Number.isFinite(result)) {
        currentInput = "Error";
        hasError = true;
        previousInput = "";
        operator = null;
    } else {
        currentInput = String(roundResult(result));
        previousInput = "";
        operator = null;
        shouldResetDisplay = true;
    }

    updateDisplay();
}

/* ==========================================
   UTILITIES
========================================== */

function roundResult(number) {
    return Math.round(number * 1e12) / 1e12;
}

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

/* ==========================================
   EVENT LISTENERS
========================================== */

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;
        const value = button.dataset.value;

        switch (action) {
            case "number":
                appendNumber(value);
                break;
            case "operator":
                chooseOperator(value);
                break;
            case "decimal":
                appendDecimal();
                break;
            case "clear":
                clearCalculator();
                break;
            case "backspace":
                backspace();
                break;
            case "equals":
                evaluate();
                break;
        }
    });
});

updateDisplay();
