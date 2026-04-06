import { LightningElement } from 'lwc';
import { createMessageContext, releaseMessageContext, publish } from 'lightning/messageService';
import ACCOUNT_RATING_FILTER from '@salesforce/messageChannel/accountRatingFilter__c';

export default class AccountRatingPublisher extends LightningElement {
    selectedRating = '';
    context = createMessageContext();

    ratingOptions = [
        { label: 'Hot', value: 'Hot' },
        { label: 'Warm', value: 'Warm' },
        { label: 'Cold', value: 'Cold' }
    ];

    handleChange(event) {
        this.selectedRating = event.target.value;
    }

    handlePublish() {
        publish(this.context, ACCOUNT_RATING_FILTER, { rating: this.selectedRating });
    }

    disconnectedCallback() {
        releaseMessageContext(this.context);
    }
}