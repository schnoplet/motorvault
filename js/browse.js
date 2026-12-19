// ======================================
// Browse Cars
// ======================================

function showBrowse() {
    const app = document.getElementById("app");
    app.innerHTML = `
        <div class="page-head">
            <h2>${icon("grid", 18)}Browse</h2>
        </div>
        <div class="toolbar">
            ${icon("search", 14)}
            <input
                id="searchBox"
                class="search-box"
                type="text"
                placeholder="Search by brand or model"
            >
            <select id="brandFilter">
                <option value="">All brands</option>
            </select>
            <select id="categoryFilter">
                <option value="">All categories</option>
            </select>
            <select id="countryFilter">
                <option value="">All countries</option>
            </select>
            <select id="sortFilter">
                <option value="brand">Brand</option>
                <option value="year">Newest first</option>
                <option value="horsepower">Horsepower</option>
                <option value="value">Value</option>
                <option value="rarity">Rarity</option>
            </select>
        </div>
        <p id="resultCount" class="result-count"></p>
        <div id="carGrid" class="car-grid"></div>
    `;

    const searchBox = document.getElementById("searchBox");
    const brandFilter = document.getElementById("brandFilter");
    const categoryFilter = document.getElementById("categoryFilter");
    const countryFilter = document.getElementById("countryFilter");
    const sortFilter = document.getElementById("sortFilter");
    const carGrid = document.getElementById("carGrid");
    const resultCount = document.getElementById("resultCount");

    function populateFilters() {
        const allCars = getAllCars();

        const brands = [...new Set(allCars.map(car => car.brand))].sort();
        brands.forEach(brand => {
            brandFilter.innerHTML += `<option value="${esc(brand)}">${esc(brand)}</option>`;
        });

        const categories = [...new Set(allCars.map(car => car.category))].sort();
        categories.forEach(category => {
            categoryFilter.innerHTML += `<option value="${esc(category)}">${esc(category)}</option>`;
        });

        const countries = [...new Set(allCars.map(car => car.country))].sort();
        countries.forEach(country => {
            countryFilter.innerHTML += `<option value="${esc(country)}">${esc(country)}</option>`;
        });
    }

    function renderCars(carList) {
        carGrid.innerHTML = "";
        resultCount.textContent = `${carList.length} ${carList.length === 1 ? "car" : "cars"}`;
        if (carList.length === 0) {
            carGrid.innerHTML = `
                <div class="empty-state">
                    ${icon("search", 26)}
                    <h2>No matches</h2>
                    <p>Try removing a filter.</p>
                </div>
            `;
            return;
        }
        carList.forEach(car => {
            carGrid.appendChild(
                createCarCard(car, {
                    showWishlist: true,
                    showGarage: true,
                })
            );
        });
    }

    const RARITY_ORDER = { Legendary: 4, Iconic: 3, Epic: 2, Rare: 1, Common: 0 };

    function filterCars() {
        let filtered = getAllCars();
        const search = searchBox.value.toLowerCase().trim();
        const brand = brandFilter.value;
        const category = categoryFilter.value;
        const country = countryFilter.value;

        filtered = filtered.filter(car => {
            const matchesSearch =
                search === "" ||
                car.brand.toLowerCase().includes(search) ||
                car.model.toLowerCase().includes(search);
            const matchesBrand = brand === "" || car.brand === brand;
            const matchesCategory = category === "" || car.category === category;
            const matchesCountry = country === "" || car.country === country;
            return matchesSearch && matchesBrand && matchesCategory && matchesCountry;
        });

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
            case "rarity":
                filtered.sort((a, b) =>
                    (RARITY_ORDER[b.rarity] || 0) - (RARITY_ORDER[a.rarity] || 0) ||
                    b.horsepower - a.horsepower
                );
                break;
            default:
                filtered.sort((a, b) =>
                    a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
                );
        }
        renderCars(filtered);
    }

    populateFilters();
    filterCars();

    searchBox.addEventListener("input", filterCars);
    brandFilter.addEventListener("change", filterCars);
    categoryFilter.addEventListener("change", filterCars);
    countryFilter.addEventListener("change", filterCars);
    sortFilter.addEventListener("change", filterCars);
}
