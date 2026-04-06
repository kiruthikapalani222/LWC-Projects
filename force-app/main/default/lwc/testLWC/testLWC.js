import { LightningElement, api, wire } from 'lwc';
import getCaseDetails from '@salesforce/apex/CaseStatusController.getCaseDetails';
import markEscalated from '@salesforce/apex/CaseStatusController.markEscalated';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

export default class CaseStatusChecker extends LightningElement {

    @api recordId;
    caseData;
    wiredCase;

    @wire(getCaseDetails, { caseId: '$recordId' })
    wiredCaseDetails(result){
        this.wiredCase = result;

        if(result.data){
            this.caseData = result.data;
        }
    }

    handleEscalate(){

        markEscalated({ caseId: this.recordId })

        .then(() => {

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Case escalated. Priority set to High',
                    variant: 'success'
                })
            );

            refreshApex(this.wiredCase);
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