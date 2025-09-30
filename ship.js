export default class Ship {
  constructor(coordinates) {
    this.coordinates = coordinates;   
    this.hits = [];                   
  }

  hit(coord) {
    if (this.coordinates.some(c => c[0] === coord[0] && c[1] === coord[1])) {
      if (!this.isHitAt(coord)) {
        this.hits.push(coord);
      }
    }
  }

  isHitAt(coord) {
    return this.hits.some(c => c[0] === coord[0] && c[1] === coord[1]);
  }

  isSunk() {
    return this.hits.length === this.coordinates.length;
  }
}
