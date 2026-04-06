import { LightningElement, track, wire } from 'lwc';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import { getPicklistValues } from 'lightning/uiObjectInfoApi';
import { updateRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import ANNUAL_REVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';

export default class UpdateAccount extends LightningElement {
    @track recordId = '';
    @track name = '';
    @track industry = '';
    @track revenue = '';
    @track industryOptions = [];
    @track selectedIndustry = ''; // ✅ ADDED this for combobox value binding

    // Get Account Object Info to retrieve default Record Type Id
    @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
    objectInfo;

    // Get Picklist values for Industry field based on default Record Type Id
    @wire(getPicklistValues, {
        recordTypeId: '$defaultRecordTypeId',
        fieldApiName: INDUSTRY_FIELD
    })
    picklistHandler({ data, error }) {
        if (data) {
            this.industryOptions = data.values.map(item => ({
                label: item.label,
                value: item.value
            }));
        }
        if (error) {
            console.error('Error fetching picklist values', error);
        }
    }

    get defaultRecordTypeId() {
        return this.objectInfo?.data?.defaultRecordTypeId;
    }

    handleIndustryChange(event) {
        this.selectedIndustry = event.detail.value;
        this.industry = this.selectedIndustry; // ✅ Update industry field for saving
    }

    handleChange(event) {
        const field = event.target.name;
        this[field] = event.target.value;
    }

    updateAccount() {
        if (!this.recordId) {
            this.showToast('Error', 'Please enter Record ID', 'error');
            return;
        }

        const fields = {
            Id: this.recordId
        };
        if (this.name) fields[NAME_FIELD.fieldApiName] = this.name;
        if (this.industry) fields[INDUSTRY_FIELD.fieldApiName] = this.industry;
        if (this.revenue) fields[ANNUAL_REVENUE_FIELD.fieldApiName] = this.revenue;

        updateRecord({ fields })
            .then(() => {
                this.showToast('Success', 'Account updated successfully!', 'success');
                this.clearForm();
            })
            .catch(error => {
                this.showToast('Error updating record', error.body.message, 'error');
            });
    }

    clearForm() {
        this.recordId = '';
        this.name = '';
        this.industry = '';
        this.revenue = '';
        this.selectedIndustry = '';
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}