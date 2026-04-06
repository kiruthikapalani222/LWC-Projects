import { LightningElement, api, track } from 'lwc';
import getFromAddresses from '@salesforce/apex/EmailToOthersController.getFromAddresses';
import sendEmail from '@salesforce/apex/EmailToOthersController.sendEmail';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class EmailToOthers extends LightningElement {
    @api recordId; // Case Id
    @track fromAddress = '';
    @track fromAddressOptions = [];
    @track toAddress = '';
    @track subject = '';
    @track body = '';

    connectedCallback() {
        getFromAddresses()
            .then((data) => {
                this.fromAddressOptions = data.map(email => ({ label: email, value: email }));
                // Set test@gmail.com as default if available
                let defaultAddress = data.find(email => email === 'test@gmail.com') || data[0];
                this.fromAddress = defaultAddress;
            })
            .catch((error) => {
                this.showToast('Error', error.body.message, 'error');
            });
    }

    handleFromChange(event) {
        this.fromAddress = event.detail.value;
    }

    handleEmailChange(event) {
        this.toAddress = event.detail.value;
    }

    handleSubjectChange(event) {
        this.subject = event.detail.value;
    }

    handleBodyChange(event) {
        this.body = event.detail.value;
    }

    handleSend() {
        if (!this.toAddress || !this.subject || !this.body) {
            this.showToast('Error', 'Please fill in all fields.', 'error');
            return;
        }

        sendEmail({ 
            fromAddress: this.fromAddress, 
            toAddress: this.toAddress, 
            subject: this.subject, 
            body: this.body, 
            caseId: this.recordId 
        })
        .then(() => {
            this.showToast('Success', 'Email sent successfully.', 'success');
            this.clearFields();
        })
        .catch((error) => {
            this.showToast('Error', error.body.message, 'error');
        });
    }

    clearFields() {
        this.toAddress = '';
        this.subject = '';
        this.body = '';
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}