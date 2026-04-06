import { LightningElement, wire, track } from 'lwc';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import { getPicklistValues } from 'lightning/uiObjectInfoApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';

export default class RecordTypePicklist extends LightningElement {
    @track recordTypeOptions = [];
    @track industryOptions = [];
    selectedRecordTypeId = '';
    selectedIndustry = '';

    // Fetch Object Info to get Record Types
    @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
    objectInfo({ data, error }) {
        if (data) {
            this.recordTypeOptions = Object.values(data.recordTypeInfos)
                /*.filter(rt => rt.available && !rt.master)
                 when filter used it shows all Available Record Types ,Unavailable Record Types ,Master Record Type. so it is used...
                 */
                
                .map(rt => ({
                    label: rt.name,
                    value: rt.recordTypeId
                }));
        }
        if (error) {
            console.error('Error fetching object info', error);
        }
    }

    // Fetch Industry Picklist values based on Record Type selected
    @wire(getPicklistValues, {
        recordTypeId: '$selectedRecordTypeId',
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

    handleRecordTypeChange(event) {
        this.selectedRecordTypeId = event.detail.value;
        this.selectedIndustry = ''; // Reset picklist selection on change
    }

    handleIndustryChange(event) {
        this.selectedIndustry = event.detail.value;
    }
}