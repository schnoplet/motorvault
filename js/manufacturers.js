// ======================================
// Manufacturer Pages
// Monogram tile + brand colour edge,
// editorial timeline.
// ======================================

function showManufacturer(brand) {
    const info = typeof manufacturers !== "undefined" ? manufacturers[brand] : null;
    const brandCars = getAllCars()
        .filter(car => car.brand === brand)
        .sort((a, b) => a.year - b.year);

    if (brandCars.length === 0) {
        return;
    }

    const app = document.getElementById("app");
    const brandColour = info ? info.colour : getBrandColor(brand);
    const totalValue = brandCars.reduce(
        (sum, car) => sum + (Number(car.value) || 0), 0
    );
    const avgHorsepower = Math.round(
        brandCars.reduce((sum, car) => sum + (Number(car.horsepower) || 0), 0) /
        brandCars.length
    );

    app.innerHTML = `
    <button class="back-button" onclick="goBack()">${icon("arrowLeft", 13)}<span>Back</span></button>

    <div class="manufacturer-header" style="--brand-colour:${brandColour};">
        <div class="monogram">${esc(brandMonogram(brand))}</div>
        <div>
            <h1>${esc(brand)}</h1>
            <p>${info ? esc(info.famous) : `${brandCars.length} cars`}</p>
        </div>
    </div>

    ${info ? `
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));">
        <div class="stat-card">
            <h3>${icon("globe", 12)}Country</h3>
            <h1 style="font-size:15px;">${esc(info.country)}</h1>
        </div>
        <div class="stat-card">
            <h3>${icon("calendar", 12)}Founded</h3>
            <h1>${esc(info.founded)}</h1>
        </div>
        <div class="stat-card">
            <h3>${icon("user", 12)}Founder</h3>
            <h1 style="font-size:15px;">${esc(info.founder)}</h1>
        </div>
        <div class="stat-card">
            <h3>${icon("vault", 12)}Headquarters</h3>
            <h1 style="font-size:15px;">${esc(info.headquarters)}</h1>
        </div>
    </div>
    <div class="settings-card">
        <h3>${icon("book", 14)}History</h3>
        <p>${esc(info.history)}</p>
    </div>
    ` : ""}

    <h2 class="section-title">${icon("road", 14)}Timeline</h2>
    <div class="timeline" style="--brand-colour:${brandColour};">
        ${brandCars.map(car => `
        <div class="timeline-item" data-id="${car.id}">
            <div class="timeline-year">${car.year}</div>
            <div class="timeline-content">
                <h3>${esc(car.model)}</h3>
                <p>${car.horsepower} hp</p>
            </div>
        </div>
        `).join("")}
    </div>

    <h2 class="section-title">${icon("grid", 14)}The cars</h2>
    <div id="manufacturerCars" class="car-grid"></div>
    `;

    app.querySelectorAll(".timeline-item").forEach(item => {
        item.addEventListener("click", () => {
            navigate(() => showProfile(Number(item.dataset.id)), null);
        });
    });

    const grid = document.getElementById("manufacturerCars");
    brandCars.forEach(car => {
        grid.appendChild(
            createCarCard(car, {
                showWishlist: true,
                showGarage: true,
            })
        );
    });
}
