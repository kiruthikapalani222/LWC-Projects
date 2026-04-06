import { LightningElement } from 'lwc';

export default class TextFormatterCS1 extends LightningElement {
    inputText = '';
    appliedClass = '';

    handleInput(event) {
        this.inputText = event.target.value;
    }

    applyFormat1() {
        this.appliedClass = 'format1';
    }

    applyFormat2() {
        this.appliedClass = 'format2';
    }

    applyFormat3() {
        this.appliedClass = 'format3';
    }
}