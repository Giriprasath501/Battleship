export function renderBoard(container, board, isEnemy = false) {
    if (!container) {
        console.error("renderBoard called with undefined container");
        return;
    }
    container.innerHTML = "";

    for (let y = 0; y < board.size; y++) {
        const row = document.createElement("div");
        row.classList.add("row");

        for (let x = 0; x < board.size; x++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");

            
            cell.dataset.x = x;
            cell.dataset.y = y;

            const occupied = board.ships.some(obj =>
                obj.coordinates.some(c => c[0] === x && c[1] === y)
            );
            if (occupied && !isEnemy) cell.classList.add("ship");

            if (board.missed.some(c => c[0] === x && c[1] === y)) cell.classList.add("miss");

            for (let obj of board.ships) {
                if (obj.coordinates.some(c => c[0] === x && c[1] === y && obj.isHitAt(c))) {
                    cell.classList.add("hit");
                }
            }

            if (isEnemy) {
                cell.addEventListener("click", () => {
                    container.dispatchEvent(
                        new CustomEvent("attack", { detail: { coord: [x, y] } })
                    );
                });
            }

            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}