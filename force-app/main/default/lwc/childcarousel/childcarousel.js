import { LightningElement,api} from 'lwc';

export default class Childcarousel extends LightningElement {
    _players = [];

    @api
    get players() {
        return this._players;
    }

    set players(value) {
        this._players = value;
    }

    get cskPlayers() {
        return this._players
            .filter(player => player.team === 'Chennai Super Kings')
            .map(player => ({
                ...player,
                nameUpper: player.name.toUpperCase()
            }));
    }

    get miPlayers() {
        return this._players
            .filter(player => player.team === 'Mumbai Indians')
            .map(player => ({
                ...player,
                nameUpper: player.name.toUpperCase()
            }));
    }
}