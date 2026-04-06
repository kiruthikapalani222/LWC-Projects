import { LightningElement, track } from 'lwc';
import searchAccounts from '@salesforce/apex/AccountSearchController.searchAccounts';

export default class AccountSearch extends LightningElement {
    @track searchKey = '';
    @track accounts = [];
    @track error;
    @track noResults = false;

    columns = [
        { label: 'Account ID', fieldName: 'Id' },
        { label: 'Account Name', fieldName: 'Name' },
        { label: 'Account Number', fieldName: 'AccountNumber' },
        { label: 'Billing State', fieldName: 'BillingState' }
    ];

    get accountsFound() {
        return this.accounts && this.accounts.length > 0;
    }

    handleChange(event) {
        this.searchKey = event.target.value;
    }

    handleSearch() {
        this.error = undefined;
        this.noResults = false;
        this.accounts = [];

        if (this.searchKey.trim() === '') {
            this.error = 'Please enter an account name to search.';
            return;
        }

        searchAccounts({ searchKey: this.searchKey })
            .then(result => {
                if (result.length > 0) {
                    this.accounts = result;
                } else {
                    this.noResults = true;
                }
            })
            .catch(err => {
                this.error = 'Error retrieving accounts';
                console.error(err);
            });
    }
}