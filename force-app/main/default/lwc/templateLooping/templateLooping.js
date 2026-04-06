import { LightningElement, track } from 'lwc';

export default class TemplateLoopingDiy extends LightningElement {
  @track leads = [];
  leadName = '';
  leadSource = '';
  annualRevenue = '';
  email = '';
  showValidationError = false;
  showLeads = false;

  handleInputChange(event) {
    const field = event.target.dataset.field;
    this[field] = event.target.value;
    this.showValidationError = false;
  }

  handleAdd() {
    const inputs = this.template.querySelectorAll('lightning-input');
    let isValid = true;
    inputs.forEach(input => {
      if (!input.checkValidity()) {
        input.reportValidity();
        isValid = false;
      }
    });

    if (!isValid) {
      this.showValidationError = true;
      return;
    }

    const newLead = {
      id: Date.now().toString(), // Generates a unique ID based on the current timestamp
      leadName: this.leadName,
      leadSource: this.leadSource,
      annualRevenue: this.annualRevenue,
      email: this.email
    };

    this.leads = [...this.leads, newLead];

    this.leadName = '';
    this.leadSource = '';
    this.annualRevenue = '';
    this.email = '';
    this.showValidationError = false;
    this.showLeads = false;
  }

  handleClear() {
    this.leadName = '';
    this.leadSource = '';
    this.annualRevenue = '';
    this.email = '';
    this.showValidationError = false;
  }

  handleDisplay() {
    this.showLeads = true;
  }
}