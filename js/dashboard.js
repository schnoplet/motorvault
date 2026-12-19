// ======================================
// Home
// Your collection at a glance plus one
// car from the catalogue. Everything on
// this page is a real number or a real
// action.
// ======================================

// The car currently in the spotlight.
// Starts as the deterministic daily pick;
// the Shuffle button swaps it on demand.
let spotlightCar = null;

function showDashboard() {
    const app = document.getElementById("app");
    if (!spotlightCar || !getCarById(spotlightCar.id)) {
        spotlightCar = getDailySpotlight();
    }
    const featured = spotlightCar;
    const owned = getOwnedCount();
    const garageCars = getGarageCars();

    const now = new Date();
    const dateLine = now.toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long"
    });

    app.innerHTML = `
<div class="dashboard-header">
    <div>
        <h1>${esc(getCollectorName())}</h1>
        <p>${owned} of ${getAllCars().length} cars collected</p>
    </div>
    <p>${dateLine}</p>
</div>

<div class="stat-row">
    <div class="stat-chip">
        <div class="label">${icon("vault", 12)}In the garage</div>
        <div class="value">${owned}</div>
    </div>
    <div class="stat-chip">
        <div class="label">${icon("heart", 12)}Wishlist</div>
        <div class="value">${getWishlistCount()}</div>
    </div>
    <div class="stat-chip">
        <div class="label">${icon("tag", 12)}Garage value</div>
        <div class="value">$${getGarageValue().toLocaleString()}</div>
    </div>
    <div class="stat-chip">
        <div class="label">${icon("globe", 12)}Countries</div>
        <div class="value">${getOwnedCountries()}</div>
    </div>
</div>

<section class="panel hero">
    <div class="hero-image">
        <img
            src="${esc(featured.image)}"
            alt="${esc(featured.brand)} ${esc(featured.model)}"
            onerror="this.onerror=null;this.src='assets/images/no-image.svg'"
        >
    </div>
    <div class="hero-info">
        <h1>${esc(featured.brand)}</h1>
        <div class="model-name">${esc(featured.model)}</div>
        <div class="hero-meta">
            <span>${icon("calendar", 13)}${featured.year}</span>
            <span>${icon("bolt", 13)}${featured.horsepower} hp</span>
            <span>${icon("gauge", 13)}${esc(featured.topSpeed)}</span>
        </div>
        <div class="hero-actions">
            <button id="featuredProfile" class="card-btn card-btn-primary">${icon("arrowRight", 13)}<span>View car</span></button>
            <button id="spotlightShuffle">${icon("shuffle", 13)}<span>Shuffle</span></button>
            <button id="featuredBrowse">${icon("grid", 13)}<span>Browse all</span></button>
        </div>
    </div>
</section>

<h2 class="section-title">${icon("vault", 14)}Your garage</h2>
<div id="homeGarage" class="car-grid"></div>
`;

    renderHomeGarage(garageCars);

    document.getElementById("featuredProfile")
        .addEventListener("click", () => navigate(() => showProfile(featured.id), null));
    document.getElementById("spotlightShuffle")
        .addEventListener("click", () => {
            spotlightCar = getRandomSpotlight(spotlightCar.id);
            showNotification(`New pick: ${spotlightCar.brand} ${spotlightCar.model}`);
            refreshCurrentPage();
        });
    document.getElementById("featuredBrowse")
        .addEventListener("click", () => navigate(showBrowse, "browseBtn"));
}

// Owned cars on the home page

function renderHomeGarage(garageCars) {
    const grid = document.getElementById("homeGarage");
    if (!grid) return;

    if (garageCars.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                ${icon("vault", 26)}
                <h2>Your garage is empty</h2>
                <p>Add cars from Browse or any car page.</p>
                <button onclick="navigate(showBrowse, 'browseBtn')">${icon("grid", 13)}<span>Browse cars</span></button>
            </div>
        `;
        return;
    }

    garageCars.forEach(car => {
        grid.appendChild(
            createCarCard(car, {
                showWishlist: true,
                showRemoveGarage: true
            })
        );
    });
}
