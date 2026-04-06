import { LightningElement, api, wire, track } from 'lwc';
import getRelatedContacts from '@salesforce/apex/RelatedContactsController.getRelatedContacts';

export default class RelatedContactsOnOpportunity extends LightningElement {
    @api recordId; // Opportunity Id
    isLoading = true;

    columns = [
        { label: 'First Name', fieldName: 'FirstName' },
        { label: 'Last Name', fieldName: 'LastName' },
        { label: 'Email', fieldName: 'Email', type: 'email' },
        { label: 'Phone', fieldName: 'Phone', type: 'phone' }
    ];

    @wire(getRelatedContacts, { opportunityId: '$recordId' })
    contacts({ data, error }) {
        this.isLoading = false;
        console.log(data);
        if (data) {
            return { data };
        } else if (error) {
            return { error };
        }
    }
}