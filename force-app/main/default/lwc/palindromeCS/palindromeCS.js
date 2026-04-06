import { LightningElement } from 'lwc';

export default class PalindromeCS extends LightningElement {
    inputText = '';
    result = '';
    isPalindrome = false;

    handleInputChange(event) {
        this.inputText = event.target.value;
        this.result = ''; // Clear previous result when input changes
    }

    checkPalindrome() {
        const cleaned = this.inputText
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '');

const reversed = cleaned.split('').reverse().join('');
        this.isPalindrome = cleaned === reversed && cleaned.length > 0;



if (this.isPalindrome) {
            this.result = `"${this.inputText}" is a palindrome.`;
        } else {
            this.result = `"${this.inputText}" is not a palindrome.`;
        }
    }
get resultClass() {
    const baseClass = 'slds-m-top_medium';
     const resultClass = this.isPalindrome ? 'slds-theme_success' : 'slds-theme_error';
   // const resultClass = this.isPalindrome ? 'green-background' : 'red-background';
    return `${baseClass} ${resultClass}`;
}

    
    
}