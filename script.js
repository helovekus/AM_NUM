// Крутой калькулятор для братка
class Calculator {
    constructor() {
        this.current = "0";
        this.total = 0;
        this.operator = "";
        this.result = false;
        this.memory = 0;
        this.history = [];
        this.display = document.getElementById('display');
        this.historyList = document.getElementById('historyList');
        
        this.init();
    }
    
    init() {
        this.updateDisplay();
        this.bindKeyboardEvents();
        this.addClickEffects();
    }
    
    // Звуковые эффекты (отключены для чистого дизайна)
    playSound(frequency = 800, duration = 100) {
        // Звуки отключены для Windows 11 стиля
    }
    
    // Эффекты при клике (упрощенные для Windows 11)
    addClickEffects() {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Простой эффект нажатия
                button.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    button.style.transform = '';
                }, 100);
            });
        });
    }
    
    // Эффект частиц отключен для чистого дизайна
    
    // Привязка клавиш
    bindKeyboardEvents() {
        document.addEventListener('keydown', (e) => {
            const key = e.key;
            
            if (key >= '0' && key <= '9' || key === '.') {
                this.numberPress(key);
            } else if (key === '+' || key === '-' || key === '*' || key === '/') {
                if (key === '*') {
                    this.operation('×');
                } else if (key === '/') {
                    this.operation('÷');
                } else {
                    this.operation(key);
                }
            } else if (key === 'Enter' || key === '=') {
                this.calculate();
            } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                this.allClear();
            } else if (key === 'Backspace') {
                this.backspace();
            }
        });
    }
    
    // Обновление дисплея
    updateDisplay() {
        this.display.textContent = this.current;
    }
    
    // Добавление в историю
    addToHistory(expression, result) {
        const historyItem = `${expression} = ${result}`;
        this.history.unshift(historyItem);
        
        // Ограничиваем историю 10 записями
        if (this.history.length > 10) {
            this.history.pop();
        }
        
        this.updateHistoryDisplay();
    }
    
    // Обновление отображения истории
    updateHistoryDisplay() {
        this.historyList.innerHTML = '';
        this.history.forEach(item => {
            const div = document.createElement('div');
            div.className = 'history-item';
            div.textContent = item;
            this.historyList.appendChild(div);
        });
    }
    
    // Нажатие цифр
    numberPress(num) {
        this.playSound(600, 50);
        
        if (this.result) {
            this.current = "";
            this.result = false;
        }
        
        if (num === '.' && this.current.includes('.')) {
            return;
        }
        
        // Проверяем длину для 14-разрядного дисплея
        if (this.current.length >= 14) {
            return;
        }
        
        if (this.current === "0" && num !== '.') {
            this.current = num;
        } else {
            this.current += num;
        }
        
        this.updateDisplay();
    }
    
    // Операции
    operation(op) {
        this.playSound(800, 80);
        
        if (this.operator && !this.result) {
            this.calculate();
        }
        
        this.total = parseFloat(this.current);
        this.operator = op;
        this.result = false;
        this.current = "0"; // Очищаем дисплей после выбора операции
        this.updateDisplay();
    }
    
    // Вычисления
    calculate() {
        if (this.operator && !this.result) {
            try {
                const expression = `${this.total} ${this.operator} ${this.current}`;
                const currentNum = parseFloat(this.current);
                
                switch (this.operator) {
                    case '+':
                        this.total += currentNum;
                        break;
                    case '-':
                        this.total -= currentNum;
                        break;
                    case '×':
                        this.total *= currentNum;
                        break;
                    case '÷':
                        if (currentNum !== 0) {
                            this.total /= currentNum;
                        } else {
                            this.current = "ERROR";
                            this.updateDisplay();
                            this.playSound(200, 200);
                            return;
                        }
                        break;
                }
                
                // Форматирование результата для 14-разрядного дисплея
                if (this.total === Math.floor(this.total)) {
                    this.current = this.total.toString();
                } else {
                    // Ограничиваем до 14 знаков
                    this.current = this.total.toPrecision(14).replace(/\.?0+$/, '');
                }
                
                // Проверяем длину и обрезаем если больше 14 символов
                if (this.current.length > 14) {
                    this.current = this.current.substring(0, 14);
                }
                
                this.updateDisplay();
                this.addToHistory(expression, this.current);
                
                this.result = true;
                this.operator = "";
                
                this.playSound(1000, 150);
                
            } catch (error) {
                this.current = "ERROR";
                this.updateDisplay();
                this.playSound(200, 200);
            }
        }
    }
    
    // Эффект успешного вычисления отключен для чистого дизайна
    
    // Очистка текущего ввода
    clearEntry() {
        this.playSound(400, 100);
        this.current = "0";
        this.updateDisplay();
    }
    
    // Очистка ввода (CE)
    clearInput() {
        this.playSound(400, 100);
        this.current = "0";
        this.updateDisplay();
    }
    
    // Полная очистка
    allClear() {
        this.playSound(400, 100);
        this.current = "0";
        this.total = 0;
        this.operator = "";
        this.result = false;
        this.updateDisplay();
    }
    
    // Очистка истории
    clearHistory() {
        this.playSound(300, 100);
        this.history = [];
        this.updateHistoryDisplay();
    }
    
    // Смена знака
    plusMinus() {
        this.playSound(700, 60);
        if (this.current !== "0") {
            if (this.current.startsWith('-')) {
                this.current = this.current.substring(1);
            } else {
                this.current = '-' + this.current;
            }
            this.updateDisplay();
        }
    }
    
    // Процент
    percentage() {
        this.playSound(650, 70);
        try {
            this.current = (parseFloat(this.current) / 100).toString();
            this.updateDisplay();
        } catch {
            this.current = "ERROR";
            this.updateDisplay();
            this.playSound(200, 200);
        }
    }
    
    // Квадратный корень
    squareRoot() {
        this.playSound(750, 80);
        try {
            const result = Math.sqrt(parseFloat(this.current));
            if (result === Math.floor(result)) {
                this.current = result.toString();
            } else {
                this.current = result.toPrecision(10).replace(/\.?0+$/, '');
            }
            this.updateDisplay();
            this.playSound(900, 100);
        } catch {
            this.current = "ERROR";
            this.updateDisplay();
            this.playSound(200, 200);
        }
    }
    
    // Тройной ноль
    tripleZero() {
        this.playSound(600, 50);
        if (this.current === "0") {
            this.current = "000";
        } else {
            this.current += "000";
        }
        this.updateDisplay();
    }
    
    // Mark Up
    markUp() {
        this.playSound(750, 80);
        try {
            if (this.total !== 0) {
                const markup = ((parseFloat(this.current) - this.total) / this.total) * 100;
                this.current = markup.toFixed(2);
                this.updateDisplay();
            }
        } catch {
            this.current = "ERROR";
            this.updateDisplay();
            this.playSound(200, 200);
        }
    }
    
    // Функции памяти
    memoryClear() {
        this.playSound(500, 80);
        this.memory = 0;
    }
    
    memoryRecall() {
        this.playSound(600, 80);
        this.current = this.memory.toString();
        this.updateDisplay();
    }
    
    memoryPlus() {
        this.playSound(700, 80);
        try {
            this.memory += parseFloat(this.current);
        } catch {
            // Игнорируем ошибки
        }
    }
    
    memoryMinus() {
        this.playSound(700, 80);
        try {
            this.memory -= parseFloat(this.current);
        } catch {
            // Игнорируем ошибки
        }
    }
    
    // Удаление последнего символа
    backspace() {
        this.playSound(500, 50);
        if (this.current.length > 1) {
            this.current = this.current.slice(0, -1);
        } else {
            this.current = "0";
        }
        this.updateDisplay();
    }
}

// Глобальные функции для HTML
let calculator;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    calculator = new Calculator();
});

// Глобальные функции для кнопок
function numberPress(num) {
    calculator.numberPress(num);
}

function operation(op) {
    calculator.operation(op);
}

function calculate() {
    calculator.calculate();
}

function clearEntry() {
    calculator.clearEntry();
}

function allClear() {
    calculator.allClear();
}

function clearHistory() {
    calculator.clearHistory();
}

function plusMinus() {
    calculator.plusMinus();
}

function percentage() {
    calculator.percentage();
}

function squareRoot() {
    calculator.squareRoot();
}

function tripleZero() {
    calculator.tripleZero();
}

function markUp() {
    calculator.markUp();
}

function memoryClear() {
    calculator.memoryClear();
}

function memoryRecall() {
    calculator.memoryRecall();
}

function memoryPlus() {
    calculator.memoryPlus();
}

function memoryMinus() {
    calculator.memoryMinus();
}

function clearInput() {
    calculator.clearInput();
}

// Дополнительные эффекты отключены для чистого дизайна Windows 11
