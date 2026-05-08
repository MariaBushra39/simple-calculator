let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let firstValue = '';

function updateDisplay() {
    if (operator && !currentInput) {
        // Jab operator set ho aur doosra number start na ho, to pehla number + operator dikhao
        display.value = firstValue + ' ' + operator;
    } else if (operator && currentInput) {
        // Jab doosra number a raha ho, to poora expression dikhao
        display.value = firstValue + ' ' + operator + ' ' + currentInput;
    } else {
        // Normal number display
        display.value = currentInput || '0';
    }
}

function appendNumber(num) {
    currentInput += num;
    updateDisplay();
}

function setOperator(op) {
    if (currentInput === '' && firstValue === '') return;
    if (firstValue !== '' && currentInput !== '') {
        calculate();
    }
    if (currentInput !== '') {
        firstValue = currentInput;
        operator = op;
        currentInput = '';
        updateDisplay();
    }
}

function calculate() {
    if (firstValue === '' || currentInput === '' || operator === '') return;
    
    let result;
    let a = parseFloat(firstValue);
    let b = parseFloat(currentInput);
    
    switch(operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': result = a / b; break;
        default: return;
    }
    
    display.value = result;
    currentInput = result.toString();
    firstValue = '';
    operator = '';
}

function clearDisplay() {
    currentInput = '';
    firstValue = '';
    operator = '';
    display.value = '0';
}