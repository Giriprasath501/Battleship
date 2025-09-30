import Ship from "./ship.js";
import Player from "./player.js";
import { renderBoard } from "./dom.js";
 import { SmartComputer } from "./ai.js"; // Assuming you have this file
import { initDragAndDrop } from "./dragdrop.js"; // Make sure path is correct

// A simple computer for the example to work



document.addEventListener("DOMContentLoaded", () => {
    const player = new Player("human");
    const computer = new SmartComputer();

    // Pre-place computer ships
    computer.board.placeShip([[5,5],[5,6]]);
    computer.board.placeShip([[7,1],[8,1],[9,1]]);

    const playerBoardEl = document.getElementById("player-board");
    const computerBoardEl = document.getElementById("computer-board");

    // Render boards
    renderBoard(playerBoardEl, player.board, false);
    renderBoard(computerBoardEl, computer.board, true);

    // --- ADD THIS LINE ---
    // Initialize the drag and drop functionality for ship placement
    initDragAndDrop(player, playerBoardEl);
    // ---------------------

    // Handle attacks on computer board
    computerBoardEl.addEventListener("attack", e => {
        const { coord } = e.detail;
        const result = player.attack(computer.board, coord);
        if (result === "invalid") return;

        renderBoard(playerBoardEl, player.board, false);
        renderBoard(computerBoardEl, computer.board, true);

        if (player.board.allShipsSunk()) return alert("Computer wins!");
        if (computer.board.allShipsSunk()) return alert("Player wins!");

        computer.randomAttack(player.board);
        renderBoard(playerBoardEl, player.board, false);
        renderBoard(computerBoardEl, computer.board, true);

        if (player.board.allShipsSunk()) return alert("Computer wins!");
        if (computer.board.allShipsSunk()) return alert("Player wins!");
    });
});