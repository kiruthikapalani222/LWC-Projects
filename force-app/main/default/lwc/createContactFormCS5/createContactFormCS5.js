import { LightningElement ,track} from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { createRecord } from 'lightning/uiRecordApi';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import FIRSTNAME_FIELD from '@salesforce/schema/Contact.FirstName';
import LASTNAME_FIELD from '@salesforce/schema/Contact.LastName';
import BIRTHDATE_FIELD from '@salesforce/schema/Contact.Birthdate';
import EMAIL_FIELD from '@salesforce/schema/Contact.Email';
import DEPARTMENT_FIELD from '@salesforce/schema/Contact.Department';


export default class CreateContactFormCS5 extends LightningElement {
  @track firstName = '';
    @track lastName = '';
    @track birthDate = '';
    @track email = '';
    @track department = '';

    handleFirstNameChange(event) {
        this.firstName = event.target.value;
    }

    handleLastNameChange(event) {
        this.lastName = event.target.value;
    }

    handleBirthDateChange(event) {
        this.birthDate = event.target.value;
    }

    handleEmailChange(event) {
        this.email = event.target.value;
    }

    handleDepartmentChange(event) {
        this.department = event.target.value;
    }

    createContact() {
        const fields = {};
        fields[FIRSTNAME_FIELD.fieldApiName] = this.firstName;
        fields[LASTNAME_FIELD.fieldApiName] = this.lastName;
        fields[BIRTHDATE_FIELD.fieldApiName] = this.birthDate;
        fields[EMAIL_FIELD.fieldApiName] = this.email;
        fields[DEPARTMENT_FIELD.fieldApiName] = this.department;

        const recordInput = { apiName: CONTACT_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(() => {
                this.showToast('Success', 'Contact created successfully!', 'success');
                this.resetFields();
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        }));
    }

    resetFields() {
        this.firstName = '';
        this.lastName = '';
        this.birthDate = '';
        this.email = '';
        this.department = '';
    }  
}