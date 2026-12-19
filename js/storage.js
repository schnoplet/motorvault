// ======================================
// Storage System V6
// - The garage is an array of car IDs,
//   so renames and duplicates can never
//   corrupt it.
// - Legacy model-name data is migrated
//   automatically on first load.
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

let garage = loadIdCollection("garage");

// ---------- Persistence ----------

function saveStorage() {
    localStorage.setItem("garage", JSON.stringify(garage));
    localStorage.setItem("customCars", JSON.stringify(customCars));
    localStorage.setItem("carEdits", JSON.stringify(carEdits));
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
