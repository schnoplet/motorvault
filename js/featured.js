// ======================================
// Random Pick (dashboard spotlight)
// Replaces "Featured today", which read
// like editorial curation and implied a
// daily admin update. This needs zero
// upkeep: the car is drawn from the vault
// itself and rotates on its own.
// ======================================

// Deterministic per-day draw, so the pick
// stays put during the day and rotates by
// itself at midnight. Same day, same car.
function getDailySpotlight() {
    const allCars = getAllCars();
    const now = new Date();
    const seed =
        now.getFullYear() * 372 +
        (now.getMonth() + 1) * 31 +
        now.getDate();
    return allCars[seed % allCars.length];
}

// Fresh draw for the Shuffle button —
// always a different car than the one
// currently on screen.
function getRandomSpotlight(excludeId) {
    const allCars = getAllCars();
    if (allCars.length < 2) return allCars[0];
    let pick;
    do {
        pick = allCars[Math.floor(Math.random() * allCars.length)];
    } while (pick.id === excludeId);
    return pick;
}
