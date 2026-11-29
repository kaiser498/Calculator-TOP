let add = (num1, num2) => (num1 + num2);
let subtract = (num1, num2) => (num1 - num2);
let multiply = (num1, num2) => (num1 * num2);
let divide = (num1, num2) => (num1 / num2);

function operate(num1, operator, num2) {
    switch (operator) {
        case "+":
            return add(num1, num2);
            break;
        case "-":
            return subtract(num1, num2);
            break;
        case "*":
            return multiply(num1, num2);
            break;
        case "/":
            return divide(num1, num2);
            break;
    }
}

let num1, num2, operator;
let theFlag = true;
let equalPresent = false;

const display = document.querySelector("#display p");
const buttons = document.querySelectorAll("button");
const decimalBtn = document.querySelector("#decimalBtn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        if (/[0-9]/.test(button.textContent)) {
            if (theFlag) {
                display.textContent = button.textContent;
                num1 = "";
                num2 = "";
                operator = "";
                theFlag = false;
            } else {
                display.textContent += button.textContent;
                equalPresent = false;
            }
        } else if (/[+\-*/]/.test(button.textContent)) {
            if (operator) {
                if (display.textContent) {
                    num2 = Number.parseFloat(display.textContent);
                    display.textContent = Number.parseFloat(
                        operate(num1, operator, num2).toFixed(4)
                    );
                } else if (!display.textContent) {
                    operator = button.textContent
                }
            }
            if (display.textContent) {
                num1 = Number.parseFloat(display.textContent);
            }
            display.textContent = "";
            operator = button.textContent;
            decimalBtn.disabled = false;
        } else if (button.textContent == "=") {
            if (!equalPresent) {
                num2 = Number.parseFloat(display.textContent);
                display.textContent = Number.parseFloat(
                    operate(num1, operator, num2).toFixed(4)
                );
                theFlag = true;
                decimalBtn.disabled = false;
                equalPresent = true;
            }
        } else if (button.textContent == "C") {
            display.textContent = "";
            num1 = "";
            num2 = "";
            operator = "";
            decimalBtn.disabled = false;
        } else if (button.textContent == ".") {
            if (display.textContent.includes(".")) {
                decimalBtn.disabled = true;
            } else {
                display.textContent += ".";
            }
        } else if (button.textContent == "CE") {
            display.textContent = display.textContent.slice(0, -1);
            decimalBtn.disabled = false;
        }
    })
})

document.addEventListener("keydown", (event) => {
    const matchingButton = Array.from(buttons).find(
        (btn) => btn.value.trim() === event.key
    );
    if (matchingButton) {
        event.preventDefault();
        matchingButton.click();
    }
})