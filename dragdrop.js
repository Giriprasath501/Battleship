import { renderBoard } from './dom.js';

let selectedShip = null;


function handleShipSelection(ship) {
    
    const allShips = document.querySelectorAll('.ship-container .ship');
    allShips.forEach(s => s.classList.remove('selected'));

    
    ship.classList.add('selected');
    selectedShip = ship;
}

function rotateSelectedShip() {
    if (!selectedShip) return;

    const currentOrientation = selectedShip.dataset.orientation;
    const newOrientation = currentOrientation === 'horizontal' ? 'vertical' : 'horizontal';
    selectedShip.dataset.orientation = newOrientation;
    selectedShip.classList.toggle('vertical', newOrientation === 'vertical');
}


export function initDragAndDrop(player, playerBoardEl) {
    const ships = document.querySelectorAll('.ship-container .ship');
    const rotateBtn = document.getElementById('rotate-btn');

    
    ships.forEach((ship, index) => {
        
        ship.id = `ship-${index}`;
        ship.setAttribute('draggable', 'true');

        
        ship.addEventListener('click', () => handleShipSelection(ship));

        
        ship.addEventListener('dragstart', (e) => {
            const shipData = {
                id: ship.id,
                length: ship.dataset.length,
                orientation: ship.dataset.orientation
            };
           
            e.dataTransfer.setData('application/json', JSON.stringify(shipData));
            
            
            setTimeout(() => ship.classList.add('dragging'), 0);
        });

        
        ship.addEventListener('dragend', () => ship.classList.remove('dragging'));
    });
    
   
    rotateBtn.addEventListener('click', rotateSelectedShip);

    
    playerBoardEl.addEventListener('dragover', (e) => {
        e.preventDefault(); 
        const cell = e.target.closest('.cell');
        if (cell) {
            cell.classList.add('drag-over');
        }
    });

    playerBoardEl.addEventListener('dragleave', (e) => {
        const cell = e.target.closest('.cell');
        if (cell) {
            cell.classList.remove('drag-over');
        }
    });

    playerBoardEl.addEventListener('drop', (e) => {
    e.preventDefault();
    const cell = e.target.closest('.cell');
    if (!cell) return;

    cell.classList.remove('drag-over');

   
    let shipData;
    try {
        shipData = JSON.parse(e.dataTransfer.getData('application/json'));
    } catch (err) {
        console.error('Failed to parse ship data:', err);
        return;
    }

    console.log('Ship data:', shipData);

    const x = parseInt(cell.dataset.x, 10);
    const y = parseInt(cell.dataset.y, 10);
    console.log(`Drop coordinates: x=${x}, y=${y}`);

    const length = parseInt(shipData.length, 10);
    const orientation = shipData.orientation;

    if (isNaN(x) || isNaN(y) || isNaN(length) || !orientation) {
        console.error('Invalid ship or cell data!');
        return;
    }

    
    const coordinates = [];
    for (let i = 0; i < length; i++) {
        let coord;
        if (orientation === 'horizontal') {
            coord = [x + i, y]; 
        } else {
            coord = [x, y + i];
        }
        coordinates.push(coord);
    }

    console.log('Calculated coordinates for ship placement:', coordinates);

    
    const boardSize = player.board.size || 10; 
    const outOfBounds = coordinates.some(([cx, cy]) => cx < 0 || cy < 0 || cx >= boardSize || cy >= boardSize);
    if (outOfBounds) {
        alert('Ship placement out of bounds!');
        return;
    }

    
    const success = player.board.placeShip(coordinates);
    console.log('Placement success?', success);

    if (success) {
        
        const draggedShipEl = document.getElementById(shipData.id);
        if (draggedShipEl) draggedShipEl.style.display = 'none';

        
        renderBoard(playerBoardEl, player.board, false);
    } else {
        alert('You cannot place a ship here!');
    }
});

}