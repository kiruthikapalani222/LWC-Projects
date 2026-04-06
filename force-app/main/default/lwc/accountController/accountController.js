import { LightningElement, track } from 'lwc';
import getAccountsByRating from '@salesforce/apex/AccountController.getAccountsByRating';

export default class accountController extends LightningElement {
    @track selectedRating = '';
    @track accounts = [];
    @track error;

    ratingOptions = [
        { label: 'Hot', value: 'Hot' },
        { label: 'Warm', value: 'Warm' },
        { label: 'Cold', value: 'Cold' }
    ];

    handleRatingChange(event) {
        this.selectedRating = event.detail.value;
        this.fetchAccounts();
    }

    fetchAccounts() {
        getAccountsByRating({ rating: this.selectedRating })
            .then(result => {
                this.accounts = result;
                this.error = undefined;
            })
            .catch(error => {
                this.error = error;
                this.accounts = [];
            });
    }
}