import { LightningElement, api, wire, track } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';

// const CONTACT_FIELDS = [
//     'Contact.MailingStreet',
//     'Contact.MailingCity',
//     'Contact.MailingState',
//     'Contact.MailingPostalCode',
//     'Contact.MailingCountry'
// ];

const ACCOUNT_FIELDS = [
    'Account.BillingStreet', 'Account.BillingCity', 'Account.BillingState', 'Account.BillingPostalCode', 'Account.BillingCountry',
    'Account.ShippingStreet', 'Account.ShippingCity', 'Account.ShippingState', 'Account.ShippingPostalCode', 'Account.ShippingCountry'
];

export default class CustomContactLookup extends LightningElement {
    @api recordId;       // Contact Id
    @track accountId='';    // Selected Account Id from Lookup
    @track accountAddress;

    // Get Contact Mailing Address once (when component loads)
    @track contactMailingAddress;

    // @wire(getRecord, { recordId: '$recordId', fields: CONTACT_FIELDS })
    // wiredContact({ data, error }) {
    //     if (data) {
    //         const { MailingStreet, MailingCity, MailingState, MailingPostalCode, MailingCountry } = data.fields;
    //         this.contactMailingAddress = this.formatAddress({
    //             street: MailingStreet?.value,
    //             city: MailingCity?.value,
    //             state: MailingState?.value,
    //             postalCode: MailingPostalCode?.value,
    //             country: MailingCountry?.value
    //         });
    //     } else if (error) {
    //         console.error('Error fetching Contact Mailing Address:', error);
    //     }
    // }

    // Get Account Billing & Shipping Address when accountId changes
    @wire(getRecord, { recordId: '$accountId', fields: ACCOUNT_FIELDS })
    wiredAccount({ data, error }) {
        if (data) {
            const billing = {
                street: data.fields.BillingStreet?.value,
                city: data.fields.BillingCity?.value,
                state: data.fields.BillingState?.value,
                postalCode: data.fields.BillingPostalCode?.value,
                country: data.fields.BillingCountry?.value
            };

            // const shipping = {
            //     street: data.fields.ShippingStreet?.value,
            //     city: data.fields.ShippingCity?.value,
            //     state: data.fields.ShippingState?.value,
            //     postalCode: data.fields.ShippingPostalCode?.value,
            //     country: data.fields.ShippingCountry?.value
            // };

            // Set Address Priority: Billing → Shipping → Contact Mailing → 'No Address Found'
            this.accountAddress =
                this.formatAddress(billing) ||
                // this.formatAddress(shipping) ||
                // this.contactMailingAddress ||
                'No Address Found for this Contact';
                console.log(this.accountAddress);

        } else if (error) {
            this.accountAddress = 'Error fetching Address';
            console.error(error);
        }
    }

    handleAccountChange(event) {
        this.accountId = event.detail.value[0];
        console.log('Selected Account Id:', JSON.stringify(this.accountId));
         console.log('Selected Account Id:', (event));
    }

    // Helper function to format an address object into string
    formatAddress(addr) {
        if (addr.street || addr.city || addr.state || addr.postalCode || addr.country) {
            return `${addr.street || ''}, ${addr.city || ''}, ${addr.state || ''} ${addr.postalCode || ''}, ${addr.country || ''}`;
        }
        return null;
    }
}