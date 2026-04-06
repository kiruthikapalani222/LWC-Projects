import { LightningElement } from 'lwc';

export default class DIYDemo extends LightningElement {
  styleInput = '';
    appliedClass = 'bold'; // Default class with normal font style

    handleInputChange(event) {
        this.styleInput = event.target.value.trim();
    }

    applyStyling() {
        const validClasses = ['colorgreen', 'colorred', 'backgroundcolorpink', 'italic'];
        if (validClasses.includes(this.styleInput)) {
            this.appliedClass = this.styleInput;
        } else {
            this.appliedClass = 'bold'; // Revert to default if input is invalid
        }
    }
}