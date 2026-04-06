import { LightningElement } from 'lwc';

export default class ParentTimer extends LightningElement {
    handlestartclick(event){
        this.refs.child.start();
    }

     handlestopclick(event){
        this.refs.child.stop();
        
    }

     handleresetclick(event){
        this.refs.child.reset();
        
    }


}