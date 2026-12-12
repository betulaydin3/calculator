let numberA = 0;
let operator = "";
let numberB = 0;
let showingResult = false;


function add(a, b) {
    const addResult = a + b;
    return addResult
}

function subtract(a, b) {
    const subtractResult = a - b;
    return subtractResult;
}

function multiply(a, b) {
    const multiplyResult = a * b;
    return multiplyResult;
}

function divide(a, b) {
    if (b === 0) {
        return ("You can't divide with 0, please try with another number.");
    }
    const divideResult = a / b;
    return divideResult;
}

function operate(operator, numberA, numberB) {
    if (operator === "+") {
        return add(numberA, numberB);
    } else if (operator === "-") {
        return subtract(numberA, numberB);
    } else if (operator === "*") {
        return multiply(numberA, numberB);
    } else if (operator === "/") {
        return divide(numberA, numberB);
    }
}

const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const equalButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");
let currentInput = "";

function resetCalculator() {
    showingResult = false;
    operator = "";
    numberA = 0;
    numberB = 0;
    currentInput = "";
    display.textContent = 0;
};


clearButton.addEventListener("click", () => {
    resetCalculator();
});


digitButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (showingResult) {
            resetCalculator();
        }
        currentInput = currentInput + button.textContent;
        display.textContent = currentInput;
    });
});

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (currentInput === "") {
            operator = button.textContent;
            showingResult = false
            return
        }
        if (operator) {
            numberB = Number(currentInput);
            let result = operate(operator, numberA, numberB);
            result = Math.round(result * 1000) / 1000;
            display.textContent = result;
            numberA = result;
        } else {
            numberA = Number(currentInput);
        }
        operator = button.textContent;
        currentInput = "";
    });
});
equalButton.addEventListener("click", () => {
    if (operator === "" || currentInput === "") {
        return;
    }
    if (operator) {
        numberB = Number(currentInput);
        let result = operate(operator, numberA, numberB);
        result = Math.round(result * 1000) / 1000;
        display.textContent = result;
        numberA = result;
    }
    showingResult = true;
    currentInput = "";
    if (operator === "/" && numberB === 0) {
        resetCalculator()
        display.textContent = "You can't divide with 0, please try with another number.";
        return;
    }
}
);