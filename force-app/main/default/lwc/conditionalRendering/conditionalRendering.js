import { LightningElement,track} from 'lwc';

export default class ConditionalRendering extends LightningElement {
 @track showLogin = false;
    @track showRegister = false;

    @track loginUsername = '';// any name
    @track loginPassword = '';//password123
    @track loginError = false;

    @track registerName = '';
    @track registerEmail = '';
    @track registerError = false;

    handleLoginCheckbox(event) {
        this.showLogin = event.target.checked;
        if (!this.showLogin) {
            this.showRegister = false;
            this.template.querySelector(".signinCheck").checked=false;
            this.resetRegisterFields();
            
        }
    }

    handleRegisterCheckbox(event) {
        this.showRegister = event.target.checked;
        if (!this.showRegister) {
            this.showLogin = false;
            this.template.querySelector(".loginCheck").checked=false;
            this.resetLoginFields();
        }
    }

    handleLoginUsernameChange(event) {
        this.loginUsername = event.target.value;
    }

    handleLoginPasswordChange(event) {
        this.loginPassword = event.target.value;
    }

    handleRegisterNameChange(event) {
        this.registerName = event.target.value;
    }

    handleRegisterEmailChange(event) {
        this.registerEmail = event.target.value;
    }

    handleLogin() {
        const validPassword = 'password123'; // Replace with your validation logic
        if (this.loginPassword === validPassword) {
            this.loginError = false;
            alert(`Welcome, ${this.loginUsername}!`);
            this.resetLoginFields();
        } else {
            this.loginError = true;
        }
    }

    handleRegister() {
        if (this.registerName && this.registerEmail) {
            this.registerError = false;
            alert(`Registration successful for ${this.registerName}!`);
            this.resetRegisterFields();
        } else {
            this.registerError = true;
        }
    }

    resetLoginFields() {
        this.loginUsername = '';
        this.loginPassword = '';
        this.loginError = false;
    }

    resetRegisterFields() {
        this.registerName = '';
        this.registerEmail = '';
        this.registerError = false;
    }

}