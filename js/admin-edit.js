// ======================================
// Edit Cars (Admin)
// In the original, edits to built-in cars
// mutated memory only and were lost on
// reload. Edits now persist via the
// carEdits layer in storage.js.
// ======================================

const EDITABLE_FIELDS = [
    "brand", "model", "category", "country", "year",
    "horsepower", "topSpeed", "rarity", "value", "image",
    "engine", "transmission", "drivetrain", "description"
];

function showEditCars() {
    const app = document.getElementById("app");
    app.innerHTML = `
    <div class="page-head"><h2>${icon("edit", 18)}Edit cars</h2><p>Edits are saved in this browser.</p></div>
    <input
        id="editSearch"
        class="search-box"
        placeholder="Search for a car..."
    >
    <div id="editGrid" class="car-grid"></div>
    <button class="back-button" onclick="navigate(showAdmin, 'adminBtn')">${icon("arrowLeft", 13)}<span>Back</span></button>
    `;
    const search = document.getElementById("editSearch");

    function render(list) {
        const grid = document.getElementById("editGrid");
        grid.innerHTML = "";
        list.forEach(car => {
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
                class="editButton"
                data-id="${car.id}">
                ${icon("edit", 12)}<span>Edit</span>
            </button>
            `;
            grid.appendChild(card);
        });

        grid.querySelectorAll(".editButton").forEach(button => {
            button.addEventListener("click", () => {
                openEditor(Number(button.dataset.id));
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

function openEditor(id) {
    const car = getCarById(id);
    if (!car) {
        showNotification("Car not found");
        return;
    }
    const app = document.getElementById("app");
    app.innerHTML = `
    <div class="page-head"><h2>${icon("edit", 18)}Editing ${esc(car.brand)} ${esc(car.model)}</h2></div>
    <div class="admin-form">
        <label>Brand</label>
        <input id="editBrand" value="${esc(car.brand)}">
        <label>Model</label>
        <input id="editModel" value="${esc(car.model)}">
        <label>Category</label>
        <select id="editCategory">
            ${["Supercar", "Hypercar", "Classic", "Sports Car", "Luxury", "SUV", "Electric", "Hybrid"]
                .map(opt => `<option ${car.category === opt ? "selected" : ""}>${opt}</option>`)
                .join("")}
        </select>
        <label>Country</label>
        <input id="editCountry" value="${esc(car.country)}">
        <label>Year</label>
        <input id="editYear" type="number" value="${esc(car.year)}">
        <label>Horsepower</label>
        <input id="editHorsepower" type="number" value="${esc(car.horsepower)}">
        <label>Top Speed</label>
        <input id="editTopSpeed" value="${esc(car.topSpeed)}">
        <label>Rarity</label>
        <select id="editRarity">
            ${["Common", "Rare", "Epic", "Iconic", "Legendary"]
                .map(opt => `<option ${car.rarity === opt ? "selected" : ""}>${opt}</option>`)
                .join("")}
        </select>
        <label>Value</label>
        <input id="editValue" type="number" value="${esc(car.value)}">
        <label>Image</label>
        <input id="editImage" value="${esc(car.image)}">
        <label>Engine</label>
        <input id="editEngine" value="${esc(car.engine || "")}">
        <label>Transmission</label>
        <input id="editTransmission" value="${esc(car.transmission || "")}">
        <label>Drivetrain</label>
        <select id="editDrivetrain">
            ${["RWD", "AWD", "FWD"]
                .map(opt => `<option ${car.drivetrain === opt ? "selected" : ""}>${opt}</option>`)
                .join("")}
        </select>
        <label>Description</label>
        <textarea id="editDescription" rows="4">${esc(car.description || "")}</textarea>
        <div class="admin-actions">
            <button id="saveEdit">${icon("check", 13)}<span>Save changes</span></button>
            <button onclick="navigate(showEditCars, null)">${icon("arrowLeft", 13)}<span>Cancel</span></button>
        </div>
    </div>
    `;
    document.getElementById("saveEdit")
        .addEventListener("click", () => saveEditedCar(id));
}

function saveEditedCar(id) {
    const car = getCarById(id);
    if (!car) {
        showNotification("Car not found");
        return;
    }
    const fields = {
        brand: document.getElementById("editBrand").value.trim(),
        model: document.getElementById("editModel").value.trim(),
        category: document.getElementById("editCategory").value,
        country: document.getElementById("editCountry").value.trim(),
        year: Number(document.getElementById("editYear").value),
        horsepower: Number(document.getElementById("editHorsepower").value),
        topSpeed: document.getElementById("editTopSpeed").value.trim(),
        rarity: document.getElementById("editRarity").value,
        value: Number(document.getElementById("editValue").value),
        image: document.getElementById("editImage").value.trim() || "assets/images/no-image.svg",
        engine: document.getElementById("editEngine").value.trim(),
        transmission: document.getElementById("editTransmission").value.trim(),
        drivetrain: document.getElementById("editDrivetrain").value,
        description: document.getElementById("editDescription").value.trim()
    };
    if (!fields.brand || !fields.model) {
        showNotification("Brand and model cannot be empty");
        return;
    }
    saveCarEdit(id, fields);
    showNotification("Car updated");
    navigate(showEditCars);
}
