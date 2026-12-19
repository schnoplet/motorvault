// ======================================
// Browse Cars
// Search plus one sort control, nothing
// else. Cards sit 7-8 across on desktop.
// ======================================

function showBrowse() {
    const app = document.getElementById("app");
    app.innerHTML = `
        <div class="page-head">
            <h2>Browse</h2>
        </div>
        <div class="toolbar">
            ${icon("search", 15)}
            <input
                id="searchBox"
                class="search-box"
                type="text"
                placeholder="Search by brand or model"
            >
            <select id="sortFilter">
                <option value="brand">Brand</option>
                <option value="year">Newest first</option>
                <option value="horsepower">Horsepower</option>
                <option value="value">Value</option>
            </select>
        </div>
        <div id="carGrid" class="car-grid browse-grid"></div>
    `;

    const searchBox = document.getElementById("searchBox");
    const sortFilter = document.getElementById("sortFilter");
    const carGrid = document.getElementById("carGrid");

    function renderCars(carList) {
        carGrid.innerHTML = "";
        if (carList.length === 0) {
            carGrid.innerHTML = `
                <div class="empty-state">
                    <h2>No matches</h2>
                    <p>Try a different search.</p>
                </div>
            `;
            return;
        }
        carList.forEach(car => {
            carGrid.appendChild(createCarCard(car, { showGarage: true }));
        });
    }

    function filterCars() {
        let filtered = getAllCars();
        const search = searchBox.value.toLowerCase().trim();

        if (search !== "") {
            filtered = filtered.filter(car =>
                car.brand.toLowerCase().includes(search) ||
                car.model.toLowerCase().includes(search)
            );
        }

        switch (sortFilter.value) {
            case "year":
                filtered.sort((a, b) => b.year - a.year);
                break;
            case "horsepower":
                filtered.sort((a, b) => b.horsepower - a.horsepower);
                break;
            case "value":
                filtered.sort((a, b) => b.value - a.value);
                break;
            default:
                filtered.sort((a, b) =>
                    a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
                );
        }
        renderCars(filtered);
    }

    filterCars();

    searchBox.addEventListener("input", filterCars);
    sortFilter.addEventListener("change", filterCars);
}
