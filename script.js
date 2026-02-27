

let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('current-op');
const prevDisplay = document.getElementById('prev-op');

function updateDisplay() {
    // Formata para o padrão brasileiro (vírgula no decimal)
    currentDisplay.innerText = currentInput.replace('.', ',');
    prevDisplay.innerText = operation ? `${previousInput} ${operation}` : '';
}

function appendNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        if (number === '.' && currentInput.includes('.')) return;
        currentInput += number;
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentInput === '' && op === '-') {
        currentInput = '-';
        updateDisplay();
        return;
    }
    if (previousInput !== '') compute();
    operation = op;
    previousInput = currentInput;
    shouldResetScreen = true;
    updateDisplay();
}

function mathFunc(type) {
    let val = parseFloat(currentInput);
    if (isNaN(val)) return;

    switch(type) {
        case 'sin': val = Math.sin(val * Math.PI / 180); break;
        case 'cos': val = Math.cos(val * Math.PI / 180); break;
        case 'tan': val = Math.tan(val * Math.PI / 180); break;
        case 'sqrt': val = Math.sqrt(val); break;
        case 'fact': val = factorial(val); break;
    }
    
    currentInput = val.toString();
    shouldResetScreen = true; 
    updateDisplay();
}

function factorial(n) {
    if (n < 0) return "Erro";
    if (n % 1 !== 0) return "Erro"; // Fatorial apenas de inteiros
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = n; i > 1; i--) res *= i;
    return res;
}

function handlePercent() {
    const current = parseFloat(currentInput);
    const prev = parseFloat(previousInput);
    if (!isNaN(prev) && operation) {
        currentInput = (prev * (current / 100)).toString();
    } else {
        currentInput = (current / 100).toString();
    }
    shouldResetScreen = true;
    updateDisplay();
}

function compute() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = prev / current; break;
        case '^': result = Math.pow(prev, current); break;
        default: return;
    }
    currentInput = result.toString();
    operation = null;
    previousInput = '';
    shouldResetScreen = true;
    updateDisplay();
}

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetScreen = false;
    updateDisplay();
}

function toggleSign() {
    currentInput = (parseFloat(currentInput) * -1).toString();
    updateDisplay();
}