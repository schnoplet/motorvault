// ======================================
// Garage
// Private collection showroom: quiet
// glass building, compact bays.
// ======================================

function showGarage() {
    const app = document.getElementById("app");
    const stats = getGarageStatistics();

    app.innerHTML = `
<div class="page-head">
    <h2>${icon("vault", 18)}Garage</h2>
</div>
<div class="garage-building ${getGarageTheme()}">
    <div class="garage-sign">
        <div>
            <h1>Garage</h1>
            <p>${stats.count} of 12 bays filled</p>
        </div>
        <div class="garage-lighting">
            <button onclick="setGarageTheme('day')"><span>Day</span></button>
            <button onclick="setGarageTheme('night')"><span>Night</span></button>
            <button onclick="setGarageTheme('showroom')"><span>Showroom</span></button>
        </div>
    </div>
    <div class="garage-status">
        <div class="garage-stat">
            <h2>${stats.count}</h2>
            <span>Cars owned</span>
        </div>
        <div class="garage-stat">
            <h2>$${stats.value.toLocaleString()}</h2>
            <span>Total value</span>
        </div>
        <div class="garage-stat">
            <h2>${stats.manufacturers}</h2>
            <span>Manufacturers</span>
        </div>
    </div>
    <div id="garageMap" class="garage-map"></div>
</div>
`;
    renderGarage();
}

// Render Garage

function renderGarage() {
    const garageMap = document.getElementById("garageMap");
    if (!garageMap) return;
    garageMap.innerHTML = "";
    const ownedCars = getGarageCars();
    const ROWS = 2;
    const COLUMNS = 6;
    const TOTAL_BAYS = ROWS * COLUMNS;
    for (let row = 0; row < ROWS; row++) {
        for (let column = 0; column < COLUMNS; column++) {
            const index = row * COLUMNS + column;
            const bay = document.createElement("div");
            bay.className = "garage-space";
            if (ownedCars[index]) {
                createFilledBay(bay, ownedCars[index], index + 1);
            } else {
                createEmptyBay(bay, index + 1);
            }
            garageMap.appendChild(bay);
        }
    }
    if (ownedCars.length > TOTAL_BAYS) {
        const note = document.createElement("p");
        note.className = "garage-overflow-note";
        note.textContent = `+ ${ownedCars.length - TOTAL_BAYS} more parked in the overflow lot`;
        garageMap.appendChild(note);
    }
}

// Filled Parking Bay

function createFilledBay(bay, car, slot) {
    bay.innerHTML = `
        <div class="garage-bay-number">BAY ${slot}</div>
        <img
            class="garage-car-image"
            src="${esc(car.image)}"
            alt="${esc(car.brand)} ${esc(car.model)}"
            loading="lazy"
            onerror="this.onerror=null;this.src='assets/images/no-image.svg'"
        >
        <div class="garage-info">
            <h3>${esc(car.brand)}</h3>
            <h2>${esc(car.model)}</h2>
            <p>${car.year} · ${car.horsepower} hp</p>
        </div>
    `;
    bay.addEventListener("click", () => {
        navigate(() => showProfile(car.id), null);
    });
}

// Empty Parking Bay

function createEmptyBay(bay, slot) {
    bay.classList.add("empty");
    bay.innerHTML = `
        <div class="garage-bay-number" style="position:absolute;top:10px;left:12px;">BAY ${slot}</div>
        <span class="empty-icon">${icon("plus", 15)}</span>
        <h2>Empty</h2>
    `;
    // An empty bay is a shortcut into the catalogue
    bay.addEventListener("click", () => {
        navigate(showBrowse, "browseBtn");
    });
}

// Helpers

function getGarageStatistics() {
    const garageCars = getGarageCars();
    return {
        count: garageCars.length,
        value: getGarageValue(),
        averageHorsepower: garageCars.length
            ? Math.round(
                garageCars.reduce(
                    (sum, car) => sum + (Number(car.horsepower) || 0), 0
                ) / garageCars.length
            )
            : 0,
        manufacturers: new Set(garageCars.map(car => car.brand)).size
    };
}
