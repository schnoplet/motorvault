// ======================================
// Delete Cars (Admin)
// Built-in cars stay protected; custom
// cars can be removed. Deleting a car
// also cleans it out of your collections.
// ======================================

function showDeleteCars() {
    const app = document.getElementById("app");
    app.innerHTML = `
    <div class="page-head"><h2>${icon("trash", 18)}Delete cars</h2><p>Custom cars only. Built-in cars are protected.</p></div>
    <input
        id="deleteSearch"
        class="search-box"
        placeholder="Search cars..."
    >
    <div id="deleteGrid" class="car-grid"></div>
    <button class="back-button" onclick="navigate(showAdmin, 'adminBtn')">${icon("arrowLeft", 13)}<span>Back</span></button>
    `;
    const search = document.getElementById("deleteSearch");

    function render(list) {
        const grid = document.getElementById("deleteGrid");
        grid.innerHTML = "";
        list.forEach(car => {
            const custom = customCars.some(c => c.id === car.id);
            const card = document.createElement("div");
            card.className = "car-card";
            card.innerHTML = `
            <img
                class="car-image"
                src="${esc(car.image)}"
                onerror="this.onerror=null;this.src='assets/images/no-image.svg'">
            <div class="brand">${esc(car.brand)}</div>
            <div class="model">${esc(car.model)}</div>
            <button
                class="deleteButton"
                data-id="${car.id}"
                ${custom ? "" : "disabled"}>
                ${custom ? "Delete" : "Built-in"}
            </button>
            `;
            grid.appendChild(card);
        });
        grid.querySelectorAll(".deleteButton:not([disabled])").forEach(button => {
            button.addEventListener("click", () => {
                deleteCar(Number(button.dataset.id));
            });
        });
    }

    render(getAllCars());
    search.addEventListener("input", () => {
        const value = search.value.toLowerCase().trim();
        if (!value) {
            render(getAllCars());
            return;
        }
        render(
            getAllCars().filter(car =>
                car.brand.toLowerCase().includes(value) ||
                car.model.toLowerCase().includes(value)
            )
        );
    });
}

function deleteCar(id) {
    const car = customCars.find(c => c.id === id);
    if (!car) {
        return;
    }
    if (!confirm(`Delete ${car.brand} ${car.model}? This cannot be undone.`)) {
        return;
    }
    deleteCustomCar(id);
    showNotification("Car deleted");
    navigate(showDeleteCars);
}
