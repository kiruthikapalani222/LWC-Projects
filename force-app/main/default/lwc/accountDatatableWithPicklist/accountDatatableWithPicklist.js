import { LightningElement, wire, track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';
import updateAccounts from '@salesforce/apex/AccountController.updateAccounts';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import PicklistDatatableType from 'c/picklistDatatableType';

const columns = [
    { label: 'Name', fieldName: 'Name' },
    {
        label: 'Rating',
        fieldName: 'Rating',
        type: 'picklistColumn',
        typeAttributes: {
            options: [
                { label: 'Hot', value: 'Hot' },
                { label: 'Warm', value: 'Warm' },
                { label: 'Cold', value: 'Cold' }
            ],
            value: { fieldName: 'Rating' },
            recordId: { fieldName: 'Id' }
        }
    }
];

export default class AccountDatatableWithPicklist extends PicklistDatatableType {
    @track accounts = [];
    columns = columns;
    draftValues = [];

    @wire(getAccounts)
    wiredAccounts({ data, error }) {
        if (data) {
            this.accounts = data;
        } else if (error) {
            console.error(error);
        }
    }

    handleSave(event) {
        const updatedFields = event.detail.draftValues;
        updateAccounts({ data: updatedFields })
            .then(() => {
                this.dispatchEvent(new ShowToastEvent({
                    title: 'Success',
                    message: 'Records Updated',
                    variant: 'success'
                }));
                this.draftValues = [];
                return refreshApex(this.wiredAccounts);
            })
            .catch(error => {
                this.dispatchEvent(new ShowToastEvent({
                    title: 'Error updating records',
                    message: error.body.message,
                    variant: 'error'
                }));
            });
    }
}