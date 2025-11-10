document.addEventListener('DOMContentLoaded', () => {

  
    const display = document.getElementById('current-operation');
    const buttons = document.querySelectorAll('.btn');

    let currentOperand = '';
    let previousOperand = '';
    let operation = undefined;

  
    const clear = () => {
        currentOperand = '';
        previousOperand = '';
        operation = undefined;
    };


    const deleteLast = () => {
        currentOperand = currentOperand.toString().slice(0, -1);
    };

   
    const appendNumber = (number) => {
        if (number === '.' && currentOperand.includes('.')) return;
        currentOperand = currentOperand.toString() + number.toString();
    };

    const chooseOperation = (op) => {
        if (currentOperand === '') return;
        if (previousOperand !== '') {
            compute();
        }

        operation = op === 'x' ? '*' : op;
        
        previousOperand = currentOperand;
        currentOperand = '';
    };

 
    const compute = () => {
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
            case '*': // La operación interna es '*'
                computation = prev * current;
                break;
            case '/':
                computation = prev / current;
                break;
            default:
                return;
        }
        currentOperand = computation.toString();
        operation = undefined;
        previousOperand = '';
    };


    const updateDisplay = () => {
        display.innerText = currentOperand;
        
        
        if (currentOperand === '') {
            display.innerText = '0';
        }
    };
    

    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const buttonText = button.innerText;

            if (button.classList.contains('number')) {
                appendNumber(buttonText);
                updateDisplay();
            } 
            else if (button.classList.contains('operator')) {
                
                // !-- LÓGICA REVISADA PARA LOS NUEVOS BOTONES --!
                switch (buttonText) {
                    case 'c':
                        clear();
                        updateDisplay();
                        break;
                    case '=':
                        compute();
                        updateDisplay();
                        break;
                    case '<': // Botón de borrar
                        deleteLast();
                        updateDisplay();
                        break;
                    default: 
                        // El resto son operadores (x, /, +, -)
                        chooseOperation(buttonText);
                        break;
                }
            }
        });
    });


    updateDisplay();
});