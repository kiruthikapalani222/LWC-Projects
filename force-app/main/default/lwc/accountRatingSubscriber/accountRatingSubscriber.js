import { LightningElement, wire } from 'lwc';
import { createMessageContext, releaseMessageContext, subscribe, MessageContext } from 'lightning/messageService';
import ACCOUNT_RATING_FILTER from '@salesforce/messageChannel/accountRatingFilter__c';
import getAccountsByRating from '@salesforce/apex/AccountController.getAccountsByRating';

export default class AccountRatingSubscriber extends LightningElement {
    accounts;
    error;
    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Rating', fieldName: 'Rating' },
        { label: 'Industry', fieldName: 'Industry' }
    ];

    context = createMessageContext();
    subscription;

    connectedCallback() {
        this.subscribeToMessageChannel();
    }

    subscribeToMessageChannel() {
        this.subscription = subscribe(this.context, ACCOUNT_RATING_FILTER, (message) => {
            this.handleMessage(message);
        });
    }

    handleMessage(message) {
        getAccountsByRating({ rating: message.rating })
            .then(result => {
                this.accounts = result;
                this.error = undefined;
            })
            .catch(error => {
                this.error = error.body.message;
                this.accounts = undefined;
            });
    }

    disconnectedCallback() {
        releaseMessageContext(this.context);
    }
}