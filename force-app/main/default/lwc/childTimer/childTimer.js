import { LightningElement,api } from 'lwc';

export default class ChildTimer extends LightningElement {
    progress=0;
    intervalId;

    @api start()
    {
        if (!this.intervalId && this.progress < 60) {
        this.intervalId=setInterval(( )=>{
            if(this.progress<60){
            this.progress=this.progress+10;}
            else{this.stop(); // auto-stop at 60 seconds

            }
        },1000); // 1 sec interval
    }
}
    @api stop(){
        clearInterval(this.intervalId);
         this.intervalId = null;

    }
    @api reset(){
        this.stop(); // stop timer here
        this.progress = 0; // reset time to 0
    }

    get formattedTime() {
        const totalSeconds = Math.floor(this.progress); // Ensure it's an integer
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
}
       

    //     get formattedTime() {
    //     const totalSeconds = Math.floor(this.progress / 10); // convert progress (10 units/sec) to seconds
    //     const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0'); //pad like 02 --.padStart(targetLength [, padString])pd string optinal
    //     const seconds = String(totalSeconds % 60).padStart(2, '0');// 2 digit format
    //     return `${minutes}:${seconds}`;//combine them to time string
    // }

}