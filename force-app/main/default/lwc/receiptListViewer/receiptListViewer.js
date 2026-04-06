// receiptListViewer.js
import { LightningElement, api, wire } from 'lwc';
import getReceipts from '@salesforce/apex/ReceiptController.getReceipts';

const COLUMNS = [
    { label: 'Receipt ID', fieldName: 'Receipt_ID__c' },
    { label: 'Amount', fieldName: 'Amount__c', type: 'currency' },
    { label: 'Mode of Pay', fieldName: 'Mode_of_Pay__c' },
    { label: 'Paid Date', fieldName: 'Amount_Paid_Date__c', type: 'date' }
];

export default class ReceiptListViewer extends LightningElement {
    @api recordId;
    receipts = [];
    columns = COLUMNS;

    @wire(getReceipts, { contactId: '$recordId' })
    wiredReceipts({ error, data }) {
        if (data) {
            this.receipts = data;
            console.log('Receipts:', this.receipts);
            console.log(data);

        } else if (error) {
            console.error(error);
        }
    }
}