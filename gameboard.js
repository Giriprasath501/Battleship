import  Ship  from "./ship.js";
export default class Gameboard {
  constructor(size = 10) {
    this.size = size;
    this.ships = [];
    this.missed = [];
  }

  placeShip(coordinates) {
  
  for (const [x, y] of coordinates) {
    if (x < 0 || y < 0 || x >= this.size || y >= this.size) {
      console.warn("Ship placement out of bounds:", coordinates);
      return false;
    }
  }

  
  for (const ship of this.ships) {
    for (const [sx, sy] of ship.coordinates) {
      if (coordinates.some(([x, y]) => x === sx && y === sy)) {
        console.warn("Ship placement overlaps another ship:", coordinates);
        return false;
      }
    }
  }

  
  const ship = new Ship(coordinates);
  this.ships.push(ship);

  return true; 
}


receiveAttack(coord) {
  for (let ship of this.ships) {
    if (ship.coordinates.some(c => c[0] === coord[0] && c[1] === coord[1])) {
      ship.hit(coord);
      console.log("Hits:", ship.hits);
      console.log("Is sunk?", ship.isSunk());
      return "hit";
    }
  }
  this.missed.push(coord);
  return "miss";
}

allShipsSunk() {
  return this.ships.every(ship => ship.isSunk());
}

}
