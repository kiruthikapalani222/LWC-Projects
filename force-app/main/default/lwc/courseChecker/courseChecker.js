import { LightningElement, track } from 'lwc';

export default class CourseSelector extends LightningElement {
    @track selectedCourse = '';

    // List of available courses
    courses = [
        { label: 'APEX', value: 'APEX' },
        { label: 'LWC', value: 'LWC' },
        { label: 'Visualforce', value: 'Visualforce' },
        { label: 'Sales Cloud', value: 'Sales Cloud' }
    ];

    // Getter to check if 'APEX' is selected
    get isApexChosen() {
        return this.selectedCourse === 'APEX';
    }

    // Handler for radio button change
    handleCourseChange(event) {
        this.selectedCourse = event.detail.value;
    }
}