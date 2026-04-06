import { LightningElement,api } from 'lwc';
import  BLOOD_DONAR from '@salesforce/schema/Blood_donar__c';
import  NAME_FIELD from '@salesforce/schema/Blood_donar__c.Name';
import  AGE_FIELD from '@salesforce/schema/Blood_donar__c.Age__c';
import  BLOOD_GROUP_FIELD from '@salesforce/schema/Blood_donar__c.Blood_group__c';
import  EMAIL_FIELD from '@salesforce/schema/Blood_donar__c.Email_ID__c';
import  PHONE_NO_FIELD from '@salesforce/schema/Blood_donar__c.Phone_No__c';
import  LAST_DONATED_DATE_FIELD from '@salesforce/schema/Blood_donar__c.Last_Donated_Date__c';


export default class BloodDonorView extends LightningElement {
    // @api recordId ='a00dL00000TRMTZQA5';
    @api recordId;
    objectApiName=BLOOD_DONAR;
    name=NAME_FIELD;
    age=AGE_FIELD;
    bloodGroup=BLOOD_GROUP_FIELD;
    email=EMAIL_FIELD;
    phoneNo=PHONE_NO_FIELD;
    lastDonatedDate=LAST_DONATED_DATE_FIELD;



}