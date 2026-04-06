// receiptModalForm.js
import { LightningElement, api, track } from 'lwc';
import createReceipt from '@salesforce/apex/ReceiptController.createReceipt';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ReceiptModalForm extends LightningElement {
    @api contactId;

    receiptId;
    amount;
    modeOfPay;
    amountPaidDate;

    get modeOptions() {
        return [
            { label: 'Cash', value: 'Cash' },
            { label: 'Card', value: 'Card' },
            { label: 'UPI', value: 'UPI' }
        ];
    }

    handleChange(event) {
        const field = event.target.dataset.field;
        this[field] = event.target.value;
    }

    handleCancel() {
        this.dispatchEvent(new CustomEvent('cancel'));
    }

    handleSubmit() {
        createReceipt({
            contactId: this.contactId,
            receiptId: this.receiptId,
            amount: this.amount,
            modeOfPay: this.modeOfPay,
            amountPaidDate: this.amountPaidDate
        })
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Receipt created successfully!',
                        variant: 'success'
                    })
                );
                this.dispatchEvent(new CustomEvent('success'));
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}