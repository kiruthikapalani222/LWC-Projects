import { LightningElement, api } from 'lwc';
import cloneCaseRecord from '@salesforce/apex/CloneCaseController.cloneCaseRecord';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';

export default class CloneCaseAction extends NavigationMixin(LightningElement) {
    @api recordId; // Automatically injected by Salesforce on Record Pages or Quick Actions

    handleClone() {
        cloneCaseRecord({ caseId: this.recordId })
            .then(clonedCaseId => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Case cloned successfully!',
                        variant: 'success'
                    })
                );

                // Navigate to the newly cloned Case
                this[NavigationMixin.Navigate]({
                    type: 'standard__recordPage',
                    attributes: {
                        recordId: clonedCaseId,
                        objectApiName: 'Case',
                        actionName: 'view'
                    }
                });
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error cloning case',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}