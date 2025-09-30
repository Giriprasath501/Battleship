import Gameboard from "./gameboard.js";

export default class Player {
  constructor(type = "human") {
    this.type = type;
    this.board = new Gameboard();
    this.attacks = [];
  }

  attack(enemy, coord) {
    if (!this.attacks.some(c => c[0] === coord[0] && c[1] === coord[1])) {
      this.attacks.push(coord);
      return enemy.receiveAttack(coord);
    }
    return "invalid";
  }

  randomAttack(enemy) {
    let coord;
    do {
      coord = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
    } while (this.attacks.some(c => c[0] === coord[0] && c[1] === coord[1]));
    return this.attack(enemy, coord);
  }
}
