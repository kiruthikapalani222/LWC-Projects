import { LightningElement ,api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CaseRecordForm extends LightningElement {
   @api recordId;// we can hard code the record id here for any one acc...

    fields = ['Subject', 'Status', 'Priority', 'Origin', 'Description'];

    handleSuccess(event) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Case updated successfully!',
                variant: 'success'
            })
        );
    }

    // handleError(event) {
    //     this.dispatchEvent(
    //         new ShowToastEvent({
    //             title: 'Error',
    //             message: event.detail.message,
    //             variant: 'error'
    //         })
    //     );
    // }  
}