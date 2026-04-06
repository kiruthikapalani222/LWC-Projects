import { LightningElement } from 'lwc';

export default class ChildToParentParent extends LightningElement {
 showModal = false;
 selectedSpots = [];

    handleOpenModal() {
        this.showModal = true;
    }

    handleCloseModal() {
        this.showModal = false;
    }
handleSelectedSpots(event) {
        this.selectedSpots = event.detail; // array of selected monument names
        this.showModal = false;
    }



}