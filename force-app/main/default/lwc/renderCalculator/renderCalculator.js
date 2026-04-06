import { LightningElement } from 'lwc';
import mainTemplate from './renderCalculator.html';
import calculatorTemplate from './calculator.html';
import scientificTemplate from './scientific.html';

export default class RenderCalculator extends LightningElement {
    selected = null;
    display = '';

render() {
    return this.selected === 'calculator' ? calculatorTemplate :
           this.selected === 'scientific' ? scientificTemplate :
           mainTemplate;
}


    // render() {
    //     if (this.selected === 'calculator') {
    //         return calculatorTemplate;
    //     } else if (this.selected === 'scientific') {
    //         return scientificTemplate;
    //     }
    //     return mainTemplate;
    // }

   selected = '';
    input = '';

    standardButtons = ['%', 'CE', 'C', '<<', '7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '^2', '=', '+'];
    scientificButtons = ['cos', '%', 'CE', '<<', 'tan', '7', '8', '9', 'log', '4', '5', '6', 'sin', '1', '2', '3', 'cbrt', 'sqrt', '=', '+'];

    render() {
        return this.selected === 'calculator' ? calculatorTemplate : this.selected === 'scientific' ? scientificTemplate : mainTemplate;
    }

    handleSelect(event) {
        this.selected = event.target.dataset.type;
        this.input = '';
    }

    handleClick(event) {
        const value = event.target.dataset.value;
        switch(value) {
            case 'C':
                this.input = '';
                break;
            case 'CE':
                this.input = this.input.slice(0, -1);
                break;
            case '<<':
                this.input = this.input.slice(0, -1);
                break;
            case '=':
                try {
                    this.input = eval(this.input);
                } catch (e) {
                    this.input = 'Error';
                }
                break;
            case '^2':
                this.input = Math.pow(eval(this.input), 2);
                break;
            case 'cos':
                this.input = Math.cos(eval(this.input));
                break;
            case 'sin':
                this.input = Math.sin(eval(this.input));
                break;
            case 'tan':
                this.input = Math.tan(eval(this.input));
                break;
            case 'log':
                this.input = Math.log10(eval(this.input));
                break;
            case 'sqrt':
                this.input = Math.sqrt(eval(this.input));
                break;
            case 'cbrt':
                this.input = Math.cbrt(eval(this.input));
                break;
            default:
                this.input += value;
        }
    }

    handleClose() {
        this.selected = '';
    }

    get currentValue() {
        return this.input;
    }
}