import { LightningElement ,api} from 'lwc';

export default class ChildTopScorer extends LightningElement {

 @api players = [];

  get topPlayer() {
    if (!this.players || this.players.length === 0) {
      return null;
    }
    return this.players.reduce((max, player) =>
      player.score > max.score ? player : max
    );
  }
}