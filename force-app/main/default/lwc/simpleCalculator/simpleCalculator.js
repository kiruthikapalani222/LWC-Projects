import { LightningElement } from 'lwc';

export default class SimpleCalculator extends LightningElement {
    number1 = 0;
    number2 = 0;
    resultDisplay = '';

    handleNumber1Change(event) {
        this.number1 = parseFloat(event.target.value);
    }

    handleNumber2Change(event) {
        this.number2 = parseFloat(event.target.value);
    }

    add() {
        this.resultDisplay = `Result: ${this.number1 + this.number2}`;
    }

    subtract() {
        this.resultDisplay = `Result: ${this.number1 - this.number2}`;
    }

    multiply() {
        this.resultDisplay = `Result: ${this.number1 * this.number2}`;
    }

    divide() {
        if (this.number2 === 0) {
            this.resultDisplay = 'Error: Cannot divide by zero';
        } else {
            this.resultDisplay = `Result: ${this.number1 / this.number2}`;
        }
    }
}