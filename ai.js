
import Player from "./player.js";

export class SmartComputer extends Player {
  constructor() {
    super("computer");
    this.targetQueue = [];
  }

  randomAttack(enemy) {
    let coord;

    if (this.targetQueue.length > 0) {
      coord = this.targetQueue.shift();
    } else {
      do {
        coord = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
      } while (this.attacks.some(c => c[0] === coord[0] && c[1] === coord[1]));
    }

    const result = this.attack(enemy, coord);

    if (result === "hit") {
  const [x, y] = coord;
  const candidates = [[x+1,y],[x-1,y],[x,y+1],[x,y-1]];
  candidates.forEach(c => {
    if (
      c[0] >= 0 && c[0] < 10 &&
      c[1] >= 0 && c[1] < 10 &&
      !this.attacks.some(a => a[0] === c[0] && a[1] === c[1]) &&
      !this.targetQueue.some(a => a[0] === c[0] && a[1] === c[1])
    ) {
      this.targetQueue.push(c);
    }
  });
}


    return result;
  }
}
