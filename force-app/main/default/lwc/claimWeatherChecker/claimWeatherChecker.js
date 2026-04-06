import { LightningElement, api } from 'lwc';
import verifyWeather from '@salesforce/apex/ClaimWeatherController.verifyWeather';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ClaimWeatherChecker extends LightningElement {

    @api recordId;

    weatherResult;

    handleVerifyWeather(){

        verifyWeather({ claimId: this.recordId })
        .then(result => {

            this.weatherResult = result;

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Weather verified: ' + result,
                    variant: 'success'
                })
            );

        })
        .catch(error => {

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: error.body.message,
                    variant: 'error'
                })
            );

        });
    }
}