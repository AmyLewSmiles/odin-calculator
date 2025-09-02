// Basic calculator logic for Odin Calculator

document.addEventListener('DOMContentLoaded', () => {
    const display = document.querySelector('.display');
    let current = '';
    let operator = null;
    let operand = null;
    let resetNext = false;

    function updateDisplay(value) {
        let str = value.toString();
        // If too long, round or use exponential notation
        const maxLen = 14;
        if (str.length > maxLen) {
            if (!isNaN(Number(str))) {
                let rounded = Number(str);
                if (Math.abs(rounded) < 1e14 && Math.abs(rounded) > 1e-8) {
                    str = rounded.toFixed(maxLen - 6); // leave room for dot and digits
                } else {
                    str = rounded.toExponential(6);
                }
                str = str.replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
            }
            if (str.length > maxLen) {
                str = str.slice(0, maxLen);
            }
        }
        display.textContent = str;
    }

    function clearAll() {
        current = '';
        operator = null;
        operand = null;
        resetNext = false;
        updateDisplay('0');
    }

    function backspace() {
        if (resetNext) return;
        current = current.slice(0, -1);
        updateDisplay(current || '0');
    }

    function inputNumber(num) {
        if (resetNext) {
            current = '';
            resetNext = false;
        }
        if (num === '.') {
            if (!current.includes('.')) {
                if (current === '') {
                    current = '0.';
                } else {
                    current += '.';
                }
                updateDisplay(current);
            }
            return;
        }
        if (current.length < 14) {
            current += num;
            updateDisplay(current);
        }
    }

    function setOperator(op) {
        if (current === '' && operand === null) return;
        if (operator && !resetNext) {
            calculate();
        }
        operand = parseFloat(current);
        operator = op;
        resetNext = true;
    }

    function calculate() {
        if (operator === null || resetNext) return;
        let result;
        const num = parseFloat(current);
        switch (operator) {
            case '+':
                result = operand + num;
                break;
            case '-':
                result = operand - num;
                break;
            case '/':
                result = num === 0 ? "Error" : operand / num;
                break;
            case 'x':
                result = operand * num;
                break;
            default:
                return;
        }
        updateDisplay(result);
        current = result.toString();
        operator = null;
        operand = null;
        resetNext = true;
    }

    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            if (!isNaN(action)) {
                inputNumber(action);
            } else if (action === '.') {
                inputNumber('.');
            } else if (action === 'clear') {
                clearAll();
            } else if (action === 'backspace') {
                backspace();
            } else if (['add', 'subtract', 'divide', 'multiply'].includes(action)) {
                const opMap = { add: '+', subtract: '-', divide: '/', multiply: 'x' };
                setOperator(opMap[action]);
            } else if (action === 'equals') {
                calculate();
            }
        });
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
            inputNumber(e.key);
        } else if (e.key === '.') {
            inputNumber('.');
        } else if (e.key === '+' || e.key === '-') {
            setOperator(e.key);
        } else if (e.key === '*' || e.key === 'x') {
            setOperator('x');
        } else if (e.key === '/') {
            setOperator('/');
        } else if (e.key === 'Enter' || e.key === '=') {
            calculate();
        } else if (e.key === 'Backspace') {
            backspace();
        } else if (e.key.toLowerCase() === 'c') {
            clearAll();
        }
    });

    clearAll();
});
