import { LightningElement, wire, track } from 'lwc';
import getContacts from '@salesforce/apex/ContactController.getContacts';
import deleteRecord from '@salesforce/apex/ContactController.deleteContact';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

const actions = [
    { label: 'Delete', name: 'delete' }
];

const COLUMNS = [
    { label: 'Name', fieldName: 'Name' },
    { label: 'Email', fieldName: 'Email' },
    { label: 'Phone', fieldName: 'Phone' },
    {
        type: 'action',
        typeAttributes: { rowActions: actions }
    }
];

export default class ContactDataTable extends LightningElement {
    @track contacts;
    @track columns = COLUMNS;
    wiredResult;

    @wire(getContacts)
    wiredContacts(result) {
        this.wiredResult = result;
        if (result.data) {
            this.contacts = result.data;
        } else if (result.error) {
            this.showToast('Error', 'Error loading contacts', 'error');
        }
    }

    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;

        if (actionName === 'delete') {
            this.deleteContact(row.Id);
        }
    }

    deleteContact(contactId) {
        deleteRecord({ contactId: contactId })
            .then(() => {
                this.showToast('Success', 'Record deleted successfully', 'success');
                return refreshApex(this.wiredResult);
            })
            .catch(error => {
                console.log(error);
                this.showToast('Error', error.body.pageErrors[0].message, 'error');
                
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: title,
                message: message,
                variant: variant
            })
        );
    }
}