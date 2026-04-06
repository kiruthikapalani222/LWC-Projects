import { LightningElement, api, track } from 'lwc';

export default class ReceiptModalLauncher extends LightningElement {
    @api recordId;      // Contact Id
    @track showModal = false;

    openModal() {
        this.showModal = true;
    }

    closeModal() {
        this.showModal = false;
    }

    handleSuccess() {
        this.closeModal();
        // Refresh receiptListViewer (can use LMS or Pub/Sub if needed)
    }
}