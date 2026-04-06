import { LightningElement, api, wire } from 'lwc';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import { getRecord } from 'lightning/uiRecordApi';

export default class ObjectInfoDisplay extends LightningElement {
    @api recordId;
    objectApiName;
    objectInfo;
    error;

    totalFields = 0; //Variables to store statistics about the object fields
    customFieldsCount = 0;
    picklistFieldsCount = 0;
    recordTypeCount = 0;
    fieldApiNames = [];

    // Get object API name dynamically based on recordId
    @wire(getRecord, { recordId: '$recordId', fields: ['Id'] })
    wiredRecord({ errors, data }) {      //Callback for getRecord
        if (data) {
            this.objectApiName = data.apiName;
        } else if (errors) {
            this.error = error.body.message;
        }
    }

    // Get object metadata using getObjectInfo
    @wire(getObjectInfo, { objectApiName: '$objectApiName' })   //to fetch object metadata
    wiredObjectInfo({ error, data }) {
        if (data) {
            this.objectInfo = data;
            const fields = Object.values(data.fields);
            this.totalFields = fields.length;
            this.customFieldsCount = fields.filter(field => field.apiName.endsWith('__c')).length;
            this.picklistFieldsCount = fields.filter(field => field.dataType === 'Picklist').length;
            this.recordTypeCount = Object.keys(data.recordTypeInfos).length;
            this.fieldApiNames = fields.map(field => field.apiName);
            this.error = undefined; //clears previuos errors
        } else if (error) {
            this.error = error.body.message;
            this.objectInfo = undefined;
        }
    }
}