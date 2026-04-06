import{ LightningElement } from 'lwc';

export default class parentCarousel extends LightningElement {
    players = [
        {
            id: 1,
            name: 'MS Dhoni',
            team: 'Chennai Super Kings',
            image: 'https://documents.iplt20.com/ipl/IPLHeadshot2025/57.png',
            info: 'Captain Cool and wicketkeeper-batsman.'
        },
        {
            id: 2,
            name: 'Ravichandhar Ashwin',
            team: 'Chennai Super Kings',
            image: 'https://documents.iplt20.com/ipl/IPLHeadshot2025/45.png',
            info: ' India’s greatest off-spinners.'
        },
        {
            id: 3,
            name: 'Ravindra Jadeja',
            team: 'Chennai Super Kings',
            image: 'https://documents.iplt20.com/ipl/IPLHeadshot2025/46.png',
            info: 'All-rounder and brilliant fielder.'
        },
        {
            id: 4,
            name: 'Rohit Sharma',
            team: 'Mumbai Indians',
            image: 'https://documents.iplt20.com/ipl/IPLHeadshot2025/6.png',
            info: 'Hitman and MI captain.'
        },
        {
            id: 5,
            name: 'Jasprit Bumrah',
            team: 'Mumbai Indians',
            image: 'https://documents.iplt20.com/ipl/IPLHeadshot2025/9.png',
            info: 'Pace spearhead with deadly yorkers.'
        },
        {
            id: 6,
            name: 'Suryakumar Yadav',
            team: 'Mumbai Indians',
            image: 'https://documents.iplt20.com/ipl/IPLHeadshot2025/174.png',
            info: 'Innovative middle-order batsman.'
        }
    ];
}