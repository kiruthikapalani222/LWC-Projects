import { LightningElement } from 'lwc';

export default class SymbolCS extends LightningElement {
    inputSymbol = '';
    description = '';

    handleInputChange(event) {
        this.inputSymbol = event.target.value.trim();
        this.description = '';
    }

    checkSymbolMeaning() {
        switch (this.inputSymbol) {
            case '%':
                this.description = 'The % operator returns the division remainder.';
                break;
            case '{}':
                this.description = 'Curly braces define a block scope or an object literal.';
                break;
            case '[]':
                this.description = 'Square brackets are used for arrays or property access.';
                break;
            case '=>':
                this.description = 'Arrow function syntax for defining functions.';
                break;
            case '!':
                this.description = 'Logical NOT operator; inverts the truthiness of a value.';
                break;
            case '===':
                this.description = 'Strict equality; checks value and type.';
                break;
            case '==':
                this.description = 'Loose equality; checks value with type coercion.';
                break;
            case '||':
                this.description = 'Logical OR; returns true if at least one operand is true.';
                break;
            case '&&':
                this.description = 'Logical AND; returns true only if both operands are true.';
                break;
            default:
                this.description = 'Invalid symbol.';
        }
}    }