import LightningDatatable from 'lightning/datatable';
import template from './picklistDatatableType.html';

export default class PicklistDatatableType extends LightningDatatable {
    static customTypes = {
        picklistColumn: {
            template,
            standardCellLayout: true,
            typeAttributes: ['options', 'value', 'recordId']
        }
    };

    handleChange(event) {
        event.preventDefault();
        const selectedEvent = new CustomEvent('cellchange', {
            composed: true,
            bubbles: true,
            detail: {
                draftValues: [
                    {
                        Id: event.target.dataset.id,
                        Rating: event.target.value
                    }
                ]
            }
        });
        this.dispatchEvent(selectedEvent);
    }
}