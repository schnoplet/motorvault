// ======================================
// Storage System V5
// - Garage and wishlist are arrays of
//   car IDs, so renames and duplicates
//   can never corrupt them.
// - Legacy model-name data is migrated
//   automatically on first load.
// - Admin edits to built-in cars are
//   persisted in localStorage ("carEdits")
//   and applied on top of the catalogue.
// ======================================

// ---------- Internal helpers ----------

function esc(text) {
    return String(text ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function loadIdCollection(key) {
    let raw;
    try {
        raw = JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
        raw = [];
    }
    if (!Array.isArray(raw) || raw.length === 0) {
        return [];
    }
    // Legacy format: array of model-name strings
    if (typeof raw[0] === "string") {
        const migrated = raw
            .map(name =>
                getAllCarsRaw().find(
                    car => car.model === name ||
                           car.model === String(name).trim()
                )
            )
            .filter(Boolean)
            .map(car => car.id);
        localStorage.setItem(key, JSON.stringify(migrated));
        return migrated;
    }
    return raw.map(Number).filter(id =>
        getCarById(id) !== undefined
    );
}

// ---------- State ----------

let customCars = (() => {
    try {
        const parsed = JSON.parse(localStorage.getItem("customCars") || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
})();

let carEdits = (() => {
    try {
        const parsed = JSON.parse(localStorage.getItem("carEdits") || "{}");
        return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
        return {};
    }
})();

let wishlist = loadIdCollection("wishlist");
let garage = loadIdCollection("garage");

let collectorName = localStorage.getItem("collectorName") || "Collector";

// ---------- Persistence ----------

function saveStorage() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    localStorage.setItem("garage", JSON.stringify(garage));
    localStorage.setItem("customCars", JSON.stringify(customCars));
    localStorage.setItem("carEdits", JSON.stringify(carEdits));
    localStorage.setItem("collectorName", collectorName);
}

// ---------- Catalogue ----------

function getAllCarsRaw() {
    return [...cars, ...customCars];
}

function getAllCars() {
    return getAllCarsRaw().map(car =>
        carEdits[car.id] ? { ...car, ...carEdits[car.id] } : car
    );
}

function getCarById(id) {
    return getAllCars().find(car => car.id === Number(id));
}

function addCustomCar(car) {
    customCars.push(car);
    saveStorage();
}

function deleteCustomCar(id) {
    const carId = Number(id);
    customCars = customCars.filter(car => car.id !== carId);
    // Keep every collection consistent after deletion
    garage = garage.filter(carId2 => carId2 !== carId);
    wishlist = wishlist.filter(carId2 => carId2 !== carId);
    try {
        const compare = JSON.parse(localStorage.getItem("compareCars") || "[]");
        if (Array.isArray(compare) && compare.includes(carId)) {
            localStorage.setItem(
                "compareCars",
                JSON.stringify(compare.filter(carId2 => carId2 !== carId))
            );
        }
    } catch {
        // compare key stays untouched if unreadable
    }
    saveStorage();
}

function saveCarEdit(id, fields) {
    carEdits[id] = { ...(carEdits[id] || {}), ...fields };
    saveStorage();
}

function resetCarEdits() {
    carEdits = {};
    saveStorage();
}

// ---------- Wishlist ----------

function addToWishlist(id) {
    const carId = Number(id);
    if (!getCarById(carId)) return;
    if (!wishlist.includes(carId)) {
        wishlist.push(carId);
        saveStorage();
    }
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(carId => carId !== Number(id));
    saveStorage();
}

function isInWishlist(id) {
    return wishlist.includes(Number(id));
}

function getWishlistCars() {
    return wishlist
        .map(getCarById)
        .filter(Boolean);
}

function getWishlistCount() {
    return wishlist.length;
}

function getWishlistValue() {
    return getWishlistCars().reduce(
        (total, car) => total + (Number(car.value) || 0), 0
    );
}

// ---------- Garage ----------

function addToGarage(id) {
    const carId = Number(id);
    if (!getCarById(carId)) return false;
    if (!garage.includes(carId)) {
        garage.push(carId);
        saveStorage();
        return true;
    }
    return false;
}

function removeFromGarage(id) {
    garage = garage.filter(carId => carId !== Number(id));
    saveStorage();
}

function isInGarage(id) {
    return garage.includes(Number(id));
}

function getGarageCars() {
    return garage
        .map(getCarById)
        .filter(Boolean);
}

function getOwnedCount() {
    return garage.length;
}

// ---------- Values ----------

function getGarageValue() {
    return getGarageCars().reduce(
        (total, car) => total + (Number(car.value) || 0), 0
    );
}

// ---------- Collector ----------

function setCollectorName(name) {
    collectorName = name;
    saveStorage();
}

function getCollectorName() {
    return collectorName;
}

// ---------- Statistics ----------

function getOwnedBrands() {
    return new Set(getGarageCars().map(car => car.brand)).size;
}

function getOwnedCountries() {
    return new Set(getGarageCars().map(car => car.country)).size;
}
