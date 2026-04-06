import { LightningElement,track } from 'lwc';

export default class ParentTopScorer extends LightningElement {
    @track playerName = '';
  @track score = '';
  @track team = '';
  @track players = [];
  @track showTopScorer = false;

  get isDisabled() {
    return this.players.length === 0;
  }

  handleNameChange(event) {
    this.playerName = event.target.value;
  }

  handleScoreChange(event) {
    this.score = event.target.value;
  }

  handleTeamChange(event) {
    this.team = event.target.value;
  }

  handleAddPlayer() {
    if (this.playerName && this.score && this.team) {
      const newPlayer = {
        name: this.playerName,
        score: parseInt(this.score, 10),
        team: this.team
      };
      this.players = [...this.players, newPlayer];
      this.playerName = '';
      this.score = '';
      this.team = '';
    }
  }

  handleShowTopScorer() {
    this.showTopScorer = true;
  }
}