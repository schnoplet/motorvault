// ======================================
// Car Profile
// Hero photo, spec sheet, related cars.
// ======================================

function showProfile(id) {
    const car = getCarById(id);
    if (!car) {
        showBrowse();
        return;
    }
    const app = document.getElementById("app");

    const owned = isInGarage(car.id);

    const specRows = [
        ["Country", car.country],
        ["Year", car.year],
        ["Horsepower", `${car.horsepower} hp`],
        ["Top speed", car.topSpeed],
        ["Category", car.category],
        ["Estimated value", `$${Number(car.value).toLocaleString()}`],
        ["Engine", car.engine],
        ["Transmission", car.transmission],
        ["Drivetrain", car.drivetrain]
    ];

    app.innerHTML = `
        <button class="back-button" onclick="goBack()">${icon("arrowLeft", 13)}<span>Back</span></button>
        <div class="profile-hero">
            <div class="profile-image-wrap">
                <img
                    class="profile-image"
                    src="${esc(car.image)}"
                    alt="${esc(car.brand)} ${esc(car.model)}"
                    onerror="this.onerror=null;this.src='assets/images/no-image.svg'"
                >
            </div>
            <div class="profile-info">
                <span class="overline">${esc(car.brand)}</span>
                <h1>${esc(car.model)}</h1>
                <p class="profile-description">${esc(car.description)}</p>
            </div>
        </div>
        <div class="profile-actions">
            <button id="profileGarageBtn" class="${owned ? "active" : ""}">
                ${owned ? "In garage" : "Add to garage"}
            </button>
            <button id="profileManufacturerBtn">More from ${esc(car.brand)}</button>
        </div>
        <div class="profile-columns">
    <div class="profile-col">
        <h2 class="section-title">Specification</h2>
        <div class="spec-sheet">
            ${specRows.map(([label, value]) => `
            <div class="spec-row">
                <span class="spec-label">${label}</span>
                <span class="spec-value">${esc(value)}</span>
            </div>
            `).join("")}
        </div>
    </div>
    <div class="profile-col">
        <h2 class="section-title">More from ${esc(car.brand)}</h2>
        <div id="similarCars" class="car-grid"></div>
    </div>
</div>
    `;

    document.getElementById("profileGarageBtn").addEventListener("click", () => {
        if (isInGarage(car.id)) removeFromGarage(car.id);
        else addToGarage(car.id);
        refreshCurrentPage();
    });

    document.getElementById("profileManufacturerBtn").addEventListener("click", () => {
        navigate(() => showManufacturer(car.brand), null);
    });

    const similarCars = getAllCars()
        .filter(c => c.brand === car.brand && c.id !== car.id)
        .slice(0, 4);
    const similarGrid = document.getElementById("similarCars");
    if (similarCars.length === 0) {
        similarGrid.innerHTML = `
            <div class="empty-state">
                <h2>No other ${esc(car.brand)} cars</h2>
            </div>
        `;
    } else {
        similarCars.forEach(similar => {
            similarGrid.appendChild(
                createCarCard(similar, { showGarage: true })
            );
        });
    }
}
