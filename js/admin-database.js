// ======================================
// Analytics Dashboard (Admin)
// ======================================

function showDatabase() {
    const app = document.getElementById("app");
    const allCars = getAllCars();
    const totalCars = allCars.length;

    const averageHorsepower = totalCars
        ? Math.round(
            allCars.reduce((sum, car) => sum + (Number(car.horsepower) || 0), 0) /
            totalCars
        )
        : 0;

    const customCount = customCars.length;
    const editCount = Object.keys(carEdits).length;

    app.innerHTML = `
        <div class="page-head"><h2>${icon("database", 18)}Database</h2></div>
        <div class="stats-grid">
            <div class="stat-card">
                <h3>${icon("grid", 12)}Cars</h3>
                <h1>${totalCars}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("heart", 12)}Wishlist</h3>
                <h1>${wishlist.length}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("vault", 12)}Garage</h3>
                <h1>${garage.length}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("tag", 12)}Garage value</h3>
                <h1>$${getGarageValue().toLocaleString()}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("award", 12)}Legendary</h3>
                <h1>${allCars.filter(car => car.rarity === "Legendary").length}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("flag", 12)}Manufacturers</h3>
                <h1>${[...new Set(allCars.map(car => car.brand))].length}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("globe", 12)}Countries</h3>
                <h1>${[...new Set(allCars.map(car => car.country))].length}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("bolt", 12)}Avg horsepower</h3>
                <h1>${averageHorsepower} hp</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("plus", 12)}Custom cars</h3>
                <h1>${customCount}</h1>
            </div>
            <div class="stat-card">
                <h3>${icon("edit", 12)}Saved edits</h3>
                <h1>${editCount}</h1>
            </div>
        </div>
        <div class="settings-card">
            <h3>${icon("wrench", 14)}Database tools</h3>
            <p>Puts built-in cars back to their original data.</p>
            <button id="resetEditsBtn">${icon("arrowLeft", 13)}<span>Reset built-in car edits</span></button>
        </div>
        <div class="admin-actions">
            <button onclick="navigate(showAdmin, 'adminBtn')">${icon("arrowLeft", 13)}<span>Back</span></button>
        </div>
    `;

    document.getElementById("resetEditsBtn").addEventListener("click", () => {
        if (!confirm("Restore all built-in cars to their original data?")) return;
        resetCarEdits();
        showNotification("Built-in cars restored");
        refreshCurrentPage();
    });
}
