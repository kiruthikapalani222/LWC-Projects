import { LightningElement } from 'lwc';

export default class ChildToParentChild extends LightningElement {
 monuments = [
        {
            name: 'Meenakshi Temple',
            imageUrl: 'https://mediaim.expedia.com/destination/2/5a433cd7f8ea09dfad052e052c4827f4.jpg',
            selected: false
        },
        {
            name: 'Taj Mahal',
            imageUrl: 'https://i0.wp.com/landlopers.com/wp-content/uploads/2018/04/Taj-Mahal-India.jpg?',
            selected: false
        },
        {
            name: 'Qutub Minar',
            imageUrl: 'https://c8.alamy.com/comp/D077DY/qutab-minar-delhi-india-unesco-world-heritage-site-D077DY.jpg',
            selected: false
        }
    ];

    handleCheckboxChange(event) {
        const selectedName = event.target.dataset.name;
        this.monuments = this.monuments.map(mon => {
            if (mon.name === selectedName) {
                return { ...mon, selected: event.target.checked };
            }
            return mon;
        });
    }

    handleCancel() {
        const selected = this.monuments
            .filter(mon => mon.selected)
            .map(mon => mon.name);

        this.dispatchEvent(new CustomEvent('selectedspots', {
            detail: selected
        }));

        this.dispatchEvent(new CustomEvent('closemodal'));
    }





    //    syntax for child to parent calling Eg:
//     const myEvent=new CustomEvent('close'); close is custom event
//     this.dispatchEvent(myEvent);
// this.dispatchEvent(new CustomEvent('eventname',{bubbles:false,detail:null})

}