// ======================================
// Garage
// The collection itself. Two quiet
// numbers and one wide grid of cars.
// ======================================

function showGarage() {
    const app = document.getElementById("app");
    const ownedCars = getGarageCars();
    const totalValue = getGarageValue();

    app.innerHTML = `
        <div class="page-head">
            <h2>Garage</h2>
        </div>
        <div class="garage-stats">
            <div class="garage-stat">
                <h3>${ownedCars.length}</h3>
                <span>Cars owned</span>
            </div>
            <div class="garage-stat">
                <h3>$${totalValue.toLocaleString()}</h3>
                <span>Total value</span>
            </div>
        </div>
        <div id="garageGrid" class="car-grid garage-grid"></div>
    `;

    const grid = document.getElementById("garageGrid");

    if (ownedCars.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <h2>Your garage is empty</h2>
                <button onclick="navigate(showBrowse, 'browseBtn')">Browse the catalogue</button>
            </div>
        `;
        return;
    }

    ownedCars.forEach(car => {
        grid.appendChild(createCarCard(car, { showRemoveGarage: true }));
    });
}
