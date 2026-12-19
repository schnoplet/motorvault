// ======================================
// Add Car Form
// ======================================

function showAddCar() {
    const app = document.getElementById("app");
    app.innerHTML = `
<div class="page-head"><h2>${icon("plus", 18)}Add car</h2></div>
<div class="admin-form">
    <label>Brand</label>
    <input id="brandInput" type="text" placeholder="Ferrari">
    <label>Model</label>
    <input id="modelInput" type="text" placeholder="F40">
    <label>Year</label>
    <input id="yearInput" type="number" placeholder="1987">
    <label>Horsepower</label>
    <input id="horsepowerInput" type="number" placeholder="478">
    <label>Top Speed</label>
    <input id="topSpeedInput" type="text" placeholder="324 km/h">
    <label>Country</label>
    <input id="countryInput" type="text" placeholder="Italy">
    <label>Category</label>
    <select id="categoryInput">
        <option>Supercar</option>
        <option>Hypercar</option>
        <option>Classic</option>
        <option>Sports Car</option>
        <option>Luxury</option>
        <option>SUV</option>
        <option>Electric</option>
        <option>Hybrid</option>
    </select>
    <label>Rarity</label>
    <select id="rarityInput">
        <option>Common</option>
        <option>Rare</option>
        <option>Epic</option>
        <option>Iconic</option>
        <option>Legendary</option>
    </select>
    <label>Value ($)</label>
    <input id="valueInput" type="number" placeholder="3500000">
    <label>Image URL or Path</label>
    <input id="imageInput" type="text" placeholder="https://... or assets/images/no-image.svg">
    <label>Engine</label>
    <input id="engineInput" type="text" placeholder="2.9L Twin-Turbo V8">
    <label>Transmission</label>
    <input id="transmissionInput" type="text" placeholder="5-speed Manual">
    <label>Drivetrain</label>
    <select id="drivetrainInput">
        <option>RWD</option>
        <option>AWD</option>
        <option>FWD</option>
    </select>
    <label>Description</label>
    <textarea id="descriptionInput" rows="4" placeholder="Optional"></textarea>
    <div class="admin-actions">
        <button id="saveCarBtn">${icon("check", 13)}<span>Save car</span></button>
        <button onclick="navigate(showAdmin, 'adminBtn')">${icon("arrowLeft", 13)}<span>Back</span></button>
    </div>
</div>
`;

    document.getElementById("saveCarBtn")
        .addEventListener("click", saveCar);
}

function saveCar() {
    const val = id => document.getElementById(id).value;
    if (
        val("brandInput").trim() === "" ||
        val("modelInput").trim() === ""
    ) {
        showNotification("Please enter both a brand and model");
        return;
    }

    const car = {
        id: Date.now(),
        brand: val("brandInput").trim(),
        model: val("modelInput").trim(),
        year: Number(val("yearInput")) || 2020,
        horsepower: Number(val("horsepowerInput")) || 0,
        topSpeed: val("topSpeedInput").trim() || "-",
        country: val("countryInput").trim() || "Unknown",
        category: val("categoryInput"),
        rarity: val("rarityInput"),
        value: Number(val("valueInput")) || 0,
        image: val("imageInput").trim() || "assets/images/no-image.svg",
        engine: val("engineInput").trim() || "-",
        transmission: val("transmissionInput").trim() || "-",
        drivetrain: val("drivetrainInput"),
        description: val("descriptionInput").trim()
    };

    addCustomCar(car);
    showNotification("Car added");
    navigate(showBrowse);
}
