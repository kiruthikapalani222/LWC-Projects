import { LightningElement, track, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';

const PAGE_SIZE = 5;

const columns = [
    { label: 'Account Name', fieldName: 'Name' },
    { label: 'Rating', fieldName: 'Rating' },
    { label: 'Phone', fieldName: 'Phone' },
    {
        type: 'button',
        typeAttributes: {
            label: 'View Details',
            name: 'view_details',
            variant: 'brand'
        }
    }
];

export default class AccountDatatableWithModal extends LightningElement {
    @track accounts = [];
    @track paginatedData = [];
    columns = columns;

    currentPage = 1;
    totalPages = 1;

    @track showModal = false;
    @track selectedRecord = {};

    @wire(getAccounts)
    wiredAccounts({ data, error }) {
        if (data) {
            this.accounts = data;
            this.totalPages = Math.ceil(this.accounts.length / PAGE_SIZE);
            this.updatePaginatedData();
        }
    }

    updatePaginatedData() {
        const start = (this.currentPage - 1) * PAGE_SIZE;
        const end = start + PAGE_SIZE;
        this.paginatedData = this.accounts.slice(start, end);
    }

    get isFirstPage() {
        return this.currentPage === 1;
    }

    get isLastPage() {
        return this.currentPage === this.totalPages;
    }

    handleNext() {
        if (!this.isLastPage) {
            this.currentPage++;
            this.updatePaginatedData();
        }
    }

    handlePrev() {
        if (!this.isFirstPage) {
            this.currentPage--;
            this.updatePaginatedData();
        }
    }

    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;

        if (actionName === 'view_details') {
            this.selectedRecord = row;
            this.showModal = true;
        }
    }

    closeModal() {
        this.showModal = false;
        this.selectedRecord = {};
    }
}