// ======================================
// Manufacturer Pages
// Plain facts, a year timeline and the
// brand's cars.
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

    app.innerHTML = `
    <button class="back-button" onclick="goBack()">${icon("arrowLeft", 13)}<span>Back</span></button>

    <div class="manufacturer-header" style="--brand-colour:${getBrandColor(brand)};">
        <div class="monogram">${esc(brandMonogram(brand))}</div>
        <div>
            <h1>${esc(brand)}</h1>
            <p>${brandCars.length} ${brandCars.length === 1 ? "car" : "cars"} in the catalogue</p>
        </div>
    </div>

    ${info ? `
    <div class="manufacturer-facts">
        <div><span>Country</span>${esc(info.country)}</div>
        <div><span>Founded</span>${esc(info.founded)}</div>
        <div><span>Founder</span>${esc(info.founder)}</div>
        <div><span>Headquarters</span>${esc(info.headquarters)}</div>
    </div>
    ` : ""}

    <h2 class="section-title">Timeline</h2>
    <div class="timeline" style="--brand-colour:${getBrandColor(brand)};">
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

    <h2 class="section-title">The cars</h2>
    <div id="manufacturerCars" class="car-grid"></div>
    `;

    app.querySelectorAll(".timeline-item").forEach(item => {
        item.addEventListener("click", () => {
            navigate(() => showProfile(Number(item.dataset.id)), null);
        });
    });

    const grid = document.getElementById("manufacturerCars");
    brandCars.forEach(car => {
        grid.appendChild(createCarCard(car, { showGarage: true }));
    });
}
