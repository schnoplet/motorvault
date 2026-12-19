// ======================================
// Car Profile
// Hero photo + spec sheet.
// ======================================

function showProfile(id) {
    const car = getCarById(id);
    if (!car) {
        showBrowse();
        return;
    }
    const app = document.getElementById("app");

    const owned = isInGarage(car.id);
    const wished = isInWishlist(car.id);

    const specRows = [
        ["road", "Country", car.country],
        ["calendar", "Year", car.year],
        ["bolt", "Horsepower", `${car.horsepower} hp`],
        ["gauge", "Top speed", car.topSpeed],
        ["layers", "Category", car.category],
        ["tag", "Estimated value", `$${Number(car.value).toLocaleString()}`],
        ["cog", "Engine", car.engine],
        ["sliders", "Transmission", car.transmission],
        ["road", "Drivetrain", car.drivetrain]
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
                <div class="rarity-badge">${esc(car.rarity)}</div>
                ${car.description ? `<p class="profile-description">${esc(car.description)}</p>` : ""}
            </div>
        </div>
        <div class="profile-actions">
            <button id="profileGarageBtn" class="${owned ? "active" : ""}">
                ${icon(owned ? "check" : "plus", 13)}<span>${owned ? "In garage" : "Add to garage"}</span>
            </button>
            <button id="profileWishlistBtn" class="${wished ? "active" : ""}">
                ${icon("heart", 13)}<span>${wished ? "In wishlist" : "Wishlist"}</span>
            </button>
            <button id="profileCompareBtn">
                ${icon("scale", 13)}<span>${isComparing(car.id) ? "Selected" : "Compare"}</span>
            </button>
            <button id="profileManufacturerBtn">
                ${icon("book", 13)}<span>Manufacturer</span>
            </button>
        </div>
        <h2 class="section-title">${icon("layers", 14)}Specification</h2>
        <div class="spec-sheet">
            ${specRows.map(([iconName, label, value]) => `
            <div class="spec-row">
                <span class="spec-label">${icon(iconName, 13)}${label}</span>
                <span class="spec-value">${esc(value)}</span>
            </div>
            `).join("")}
        </div>
        <h2 class="section-title">${icon("grid", 14)}More from ${esc(car.brand)}</h2>
        <div id="similarCars" class="car-grid"></div>
    `;

    document.getElementById("profileWishlistBtn").addEventListener("click", () => {
        if (isInWishlist(car.id)) {
            removeFromWishlist(car.id);
            showNotification(`${car.model} removed from wishlist`);
        } else {
            addToWishlist(car.id);
            showNotification(`${car.model} added to your wishlist`);
        }
        refreshCurrentPage();
    });

    document.getElementById("profileGarageBtn").addEventListener("click", () => {
        if (isInGarage(car.id)) {
            removeFromGarage(car.id);
            showNotification(`${car.model} removed from garage`);
        } else {
            addToGarage(car.id);
            showNotification(`${car.model} added to your garage`);
        }
        refreshCurrentPage();
    });

    document.getElementById("profileCompareBtn").addEventListener("click", () => {
        toggleCompare(car.id);
        refreshCurrentPage();
    });

    document.getElementById("profileManufacturerBtn").addEventListener("click", () => {
        const brandCars = getAllCars().filter(c => c.brand === car.brand);
        if (brandCars.length === 0) {
            showNotification(`No cars from ${car.brand} in the catalogue`);
            return;
        }
        navigate(() => showManufacturer(car.brand), null);
    });

    const similarCars = getAllCars()
        .filter(c => c.brand === car.brand && c.id !== car.id)
        .slice(0, 4);
    const similarGrid = document.getElementById("similarCars");
    if (similarCars.length === 0) {
        similarGrid.innerHTML = `
            <div class="empty-state">
                ${icon("grid", 24)}
                <h2>No other ${esc(car.brand)} cars</h2>
            </div>
        `;
    } else {
        similarCars.forEach(similar => {
            similarGrid.appendChild(
                createCarCard(similar, {
                    showWishlist: true,
                    showGarage: true,
                })
            );
        });
    }
}
