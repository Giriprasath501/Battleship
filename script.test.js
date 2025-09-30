import { Ship } from "./script.js";
import Gameboard from "./gameboard.js";

test("ship registers a hit", () => {
  const ship = new Ship(3);
  ship.hit();
  expect(ship.hits).toBe(1);
});

test("ship sinks after enough hits", () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});
test("place and hit a ship", () => {
  const board = new Gameboard();
  board.placeShip(2, [[0,0],[0,1]]);
  expect(board.receiveAttack([0,0])).toBe("hit");
});

test("records missed attack", () => {
  const board = new Gameboard();
  board.placeShip(2, [[0,0],[0,1]]);
  expect(board.receiveAttack([1,1])).toBe("miss");
  expect(board.missed).toContainEqual([1,1]);
});
