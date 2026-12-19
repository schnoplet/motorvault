// ======================================
// Garage Themes
// ======================================

function getGarageTheme() {
    return localStorage.getItem("garageTheme") || "day";
}

function setGarageTheme(theme) {
    localStorage.setItem("garageTheme", theme);
    showGarage();
}
