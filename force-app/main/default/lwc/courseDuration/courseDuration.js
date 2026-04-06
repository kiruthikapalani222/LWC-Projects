import { LightningElement,track } from 'lwc';

export default class CourseDuration extends LightningElement {
     @track totalDays = 0;
    @track remainingDays = 0;

    // Handler for Total Days input change
    handleTotalDaysChange(event) {
        const input = event.target.value;
        this.totalDays = input ? parseInt(input, 10) : 0;
    }

    // Handler for Remaining Days input change
    handleRemainingDaysChange(event) {
        const input = event.target.value;
        this.remainingDays = input ? parseInt(input, 10) : 0;
    }

    // Getter to calculate number of weeks
    get noOfWeeks() {
        return this.totalDays > 0 ? Math.floor(this.totalDays / 7): 0;
    }
}