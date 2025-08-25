document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    const currentOperandElement = document.querySelector('.current-operand');
    const previousOperandElement = document.querySelector('.previous-operand');
    const clearButton = document.querySelector('.clear');
    const deleteButton = document.querySelector('.delete');
    const equalsButton = document.querySelector('.equals');
    const numberButtons = document.querySelectorAll('.number');
    const operatorButtons = document.querySelectorAll('.operator');
    
    let currentOperand = '0';
    let previousOperand = '';
    let operation = undefined;
    let shouldResetScreen = false;
    
    // Check for saved theme preference
    if (localStorage.getItem('theme') === 'dark-mode') {
        body.classList.replace('light-mode', 'dark-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
    
    // Theme toggle functionality
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark-mode');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light-mode');
        }
    });
    
    function updateDisplay() {
        currentOperandElement.textContent = currentOperand;
        if (operation != null) {
            previousOperandElement.textContent = `${previousOperand} ${getOperationSymbol(operation)}`;
        } else {
            previousOperandElement.textContent = previousOperand;
        }
    }
    
    function getOperationSymbol(op) {
        switch(op) {
            case '+': return '+';
            case '-': return '-';
            case '×': return '×';
            case '÷': return '÷';
            case '%': return '%';
            default: return '';
        }
    }
    
    function clear() {
        currentOperand = '0';
        previousOperand = '';
        operation = undefined;
    }
    
    function deleteDigit() {
        if (currentOperand.length === 1) {
            currentOperand = '0';
        } else {
            currentOperand = currentOperand.slice(0, -1);
        }
    }
    
    function appendNumber(number) {
        if (shouldResetScreen) {
            currentOperand = '';
            shouldResetScreen = false;
        }
        
        if (number === '.' && currentOperand.includes('.')) return;
        if (currentOperand === '0' && number !== '.') {
            currentOperand = number;
        } else {
            currentOperand += number;
        }
    }
    
    function chooseOperation(op) {
        if (currentOperand === '') return;
        if (previousOperand !== '') {
            calculate();
        }
        
        operation = op;
        previousOperand = currentOperand;
        shouldResetScreen = true;
    }
    
    function calculate() {
        let computation;
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    computation = 'Error';
                } else {
                    computation = prev / current;
                }
                break;
            case '%':
                computation = prev % current;
                break;
            default:
                return;
        }
        
        currentOperand = computation.toString();
        operation = undefined;
        previousOperand = '';
    }
    
    // Event listeners for calculator buttons
    clearButton.addEventListener('click', () => {
        clear();
        updateDisplay();
    });
    
    deleteButton.addEventListener('click', () => {
        deleteDigit();
        updateDisplay();
    });
    
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            appendNumber(button.textContent);
            updateDisplay();
        });
    });
    
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            chooseOperation(button.textContent);
            updateDisplay();
        });
    });
    
    equalsButton.addEventListener('click', () => {
        calculate();
        updateDisplay();
    });
    
    // Initialize display
    updateDisplay();
});