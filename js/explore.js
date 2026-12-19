// ======================================
// Explore Hub
// ======================================

function showExplore() {
    const app = document.getElementById("app");
    app.innerHTML = `
        <div class="page-head">
            <h2>${icon("compass", 18)}Explore</h2>
        </div>
        <div class="explore-grid">
            <div class="explore-card" id="countryExplore">
                ${icon("globe", 20)}
                <h2>Countries</h2>
            </div>
            <div class="explore-card" id="brandExplore">
                ${icon("flag", 20)}
                <h2>Manufacturers</h2>
            </div>
            <div class="explore-card" id="decadeExplore">
                ${icon("calendar", 20)}
                <h2>Decades</h2>
            </div>
            <div class="explore-card" id="horsepowerExplore">
                ${icon("bolt", 20)}
                <h2>Horsepower</h2>
            </div>
            <div class="explore-card" id="rarityExplore">
                ${icon("award", 20)}
                <h2>Rarity</h2>
            </div>
        </div>
    `;
    // Every sub-page must go through navigate() so it lands on the
    // history stack — otherwise "Back" skips the hub and jumps to
    // whatever page the user was on before Explore (e.g. Browse).
    document.getElementById("countryExplore")
        .addEventListener("click", () => navigate(showCountries));
    document.getElementById("brandExplore")
        .addEventListener("click", () => navigate(showBrands));
    document.getElementById("decadeExplore")
        .addEventListener("click", () => navigate(showDecades));
    document.getElementById("horsepowerExplore")
        .addEventListener("click", () => navigate(showHorsepower));
    document.getElementById("rarityExplore")
        .addEventListener("click", () => navigate(showRarityExplorer));
}

// Countries

function showCountries() {
    const countries = [...new Set(getAllCars().map(car => car.country))].sort();
    showExploreMenu("Countries", countries, browseCountry);
}

// Manufacturers

function showBrands() {
    const brands = [...new Set(getAllCars().map(car => car.brand))].sort();
    showExploreMenu("Manufacturers", brands, browseBrand);
}

// Decades

function showDecades() {
    const decades = [...new Set(getAllCars().map(car => Math.floor(car.year / 10) * 10))]
        .sort((a, b) => a - b)
        .map(d => `${d}s`);
    showExploreMenu("By decade", decades, browseDecade);
}

// Horsepower

function showHorsepower() {
    const app = document.getElementById("app");
    app.innerHTML = `
    <button class="back-button" onclick="goBack()">${icon("arrowLeft", 13)}<span>Back</span></button>
    <div class="page-head">
        <h2>${icon("bolt", 18)}Horsepower</h2>
    </div>
    <div class="explore-grid">
        ${[
            [0, 300, "0–300 hp"],
            [300, 500, "300–500 hp"],
            [500, 700, "500–700 hp"],
            [700, 1000, "700–1000 hp"],
            [1000, 99999, "1000+ hp"]
        ].map(([min, max, label]) => `
        <div class="explore-card" data-min="${min}" data-max="${max}">
            ${icon("bolt", 20)}
            <h2>${label}</h2>
        </div>
        `).join("")}
    </div>
    `;
    app.querySelectorAll(".explore-card").forEach(card => {
        card.addEventListener("click", () => {
            navigate(() =>
                browseHorsepower(Number(card.dataset.min), Number(card.dataset.max)), null);
        });
    });
}

// Rarity

function showRarityExplorer() {
    const rarities = [...new Set(getAllCars().map(car => car.rarity))];
    showExploreMenu("By rarity", rarities, browseRarity);
}

// Reusable Explore Menu

function showExploreMenu(title, items, clickFunction) {
    const app = document.getElementById("app");
    app.innerHTML = `
    <button class="back-button" onclick="goBack()">${icon("arrowLeft", 13)}<span>Back</span></button>
    <div class="page-head">
        <h2>${icon("compass", 18)}${esc(title)}</h2>
        <p>${items.length} categories</p>
    </div>
    <div class="explore-grid">
    ${items.map(item => `
        <div class="explore-card" data-value="${esc(item)}">
            <h2>${esc(item)}</h2>
        </div>
    `).join("")}
    </div>
    `;
    app.querySelectorAll(".explore-card").forEach(card => {
        card.addEventListener("click", () => {
            const value = card.dataset.value;
            navigate(() => clickFunction(value), null);
        });
    });
}

// Browse Functions

function browseCountry(country) {
    const cars = getAllCars().filter(car => car.country === country);
    showExploreResults(country, cars);
}

function browseBrand(brand) {
    const cars = getAllCars().filter(car => car.brand === brand);
    if (typeof manufacturers !== "undefined" && manufacturers[brand]) {
        showManufacturer(brand);
        return;
    }
    showExploreResults(brand, cars);
}

function browseDecade(decade) {
    const start = Number(String(decade).replace("s", ""));
    const cars = getAllCars().filter(
        car => car.year >= start && car.year < start + 10
    );
    showExploreResults(decade, cars);
}

function browseHorsepower(min, max) {
    const cars = getAllCars().filter(
        car => car.horsepower >= min && car.horsepower < max
    );
    const label = max >= 99999 ? `${min.toLocaleString()}+ hp` : `${min.toLocaleString()}–${max.toLocaleString()} hp`;
    showExploreResults(label, cars);
}

function browseRarity(rarity) {
    const cars = getAllCars().filter(car => car.rarity === rarity);
    showExploreResults(rarity, cars);
}

// Explore Results

function showExploreResults(title, results) {
    const app = document.getElementById("app");
    app.innerHTML = `
    <button class="back-button" onclick="goBack()">${icon("arrowLeft", 13)}<span>Back</span></button>
    <div class="page-head">
        <h2>${icon("compass", 18)}${esc(title)}</h2>
        <p>${results.length} ${results.length === 1 ? "car" : "cars"}</p>
    </div>
    <div id="exploreGrid" class="car-grid"></div>
    `;
    const grid = document.getElementById("exploreGrid");
    if (results.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                ${icon("search", 26)}
                <h2>No cars in this category</h2>
            </div>
        `;
        return;
    }
    results.forEach(car => {
        grid.appendChild(
            createCarCard(car, {
                showWishlist: true,
                showGarage: true,
            })
        );
    });
}
