// ======================================
// Compare Cars
// - Selection persists across reloads
// - Picker page when fewer than two cars
// - Head-to-head table with winners
// ======================================

let compareCars = (() => {
    try {
        const parsed = JSON.parse(localStorage.getItem("compareCars") || "[]");
        return Array.isArray(parsed) ? parsed.map(Number) : [];
    } catch {
        return [];
    }
})();

function saveCompare() {
    localStorage.setItem("compareCars", JSON.stringify(compareCars));
}

function isComparing(id) {
    return compareCars.includes(Number(id));
}

function toggleCompare(id) {
    const carId = Number(id);
    if (compareCars.includes(carId)) {
        compareCars = compareCars.filter(carId2 => carId2 !== carId);
        showNotification("Removed from comparison");
    } else {
        if (compareCars.length >= 2) {
            showNotification("Max 2 cars. Remove one first.");
            return;
        }
        compareCars.push(carId);
        showNotification(
            compareCars.length === 2
                ? "Two picked. Open Compare."
                : "Pick one more car"
        );
    }
    saveCompare();
}

function showCompare() {
    const app = document.getElementById("app");

    // Drop any id that no longer points at a real car
    // (e.g. a custom car that was deleted in Admin)
    const valid = compareCars.filter(id => getCarById(id) !== undefined);
    if (valid.length !== compareCars.length) {
        compareCars = valid;
        saveCompare();
    }

    const car1 = compareCars[0] !== undefined ? getCarById(compareCars[0]) : null;
    const car2 = compareCars[1] !== undefined ? getCarById(compareCars[1]) : null;

    if (!car1 || !car2) {
        const picked = [car1, car2].filter(Boolean);
        app.innerHTML = `
            <div class="page-head">
                <h2>${icon("scale", 18)}Compare</h2>
            </div>
            <div class="compare-picker">
                ${[0, 1].map(slot => picked[slot] ? `
                    <div class="compare-card">
                        <img class="car-image" style="border-radius:10px;aspect-ratio:16/10;object-fit:cover;width:100%;"
                            src="${esc(picked[slot].image)}"
                            onerror="this.onerror=null;this.src='assets/images/no-image.svg'">
                        <h2>${esc(picked[slot].brand)}</h2>
                        <h3>${esc(picked[slot].model)}</h3>
                        <button onclick="toggleCompare(${picked[slot].id}); refreshCurrentPage();">
                            ${icon("close", 12)}<span>Remove</span>
                        </button>
                    </div>
                ` : `
                    <div class="compare-card compare-empty">Slot ${slot + 1}: empty</div>
                `).join("")}
            </div>
            <p class="compare-hint">
                Press Compare on any car card to fill the slots.
            </p>
        `;
        return;
    }

    const rows = [
        {
            label: "Horsepower",
            a: `${car1.horsepower} hp`,
            b: `${car2.horsepower} hp`,
            aWins: Number(car1.horsepower) > Number(car2.horsepower),
            bWins: Number(car2.horsepower) > Number(car1.horsepower)
        },
        {
            label: "Top speed",
            a: esc(car1.topSpeed),
            b: esc(car2.topSpeed),
            aWins: parseFloat(car1.topSpeed) > parseFloat(car2.topSpeed),
            bWins: parseFloat(car2.topSpeed) > parseFloat(car1.topSpeed)
        },
        {
            label: "Value",
            a: `$${Number(car1.value).toLocaleString()}`,
            b: `$${Number(car2.value).toLocaleString()}`,
            aWins: Number(car1.value) > Number(car2.value),
            bWins: Number(car2.value) > Number(car1.value)
        },
        {
            label: "Year",
            a: car1.year,
            b: car2.year,
            aWins: Number(car1.year) > Number(car2.year),
            bWins: Number(car2.year) > Number(car1.year)
        },
        {
            label: "Engine",
            a: esc(car1.engine || "—"),
            b: esc(car2.engine || "—")
        },
        {
            label: "Drivetrain",
            a: esc(car1.drivetrain || "—"),
            b: esc(car2.drivetrain || "—")
        },
        {
            label: "Country",
            a: esc(car1.country),
            b: esc(car2.country)
        },
        {
            label: "Rarity",
            a: esc(car1.rarity),
            b: esc(car2.rarity)
        }
    ];

    app.innerHTML = `
        <div class="page-head">
            <h2>${icon("scale", 18)}Compare</h2>
        </div>
        <div class="compare-table-wrap">
            <table class="compare-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>
                            <img class="compare-thumb" src="${esc(car1.image)}"
                                onerror="this.onerror=null;this.src='assets/images/no-image.svg'">
                            <div class="compare-name">${esc(car1.brand)}<strong>${esc(car1.model)}</strong></div>
                        </th>
                        <th>
                            <img class="compare-thumb" src="${esc(car2.image)}"
                                onerror="this.onerror=null;this.src='assets/images/no-image.svg'">
                            <div class="compare-name">${esc(car2.brand)}<strong>${esc(car2.model)}</strong></div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    ${rows.map(row => `
                    <tr>
                        <td class="compare-label">${row.label}</td>
                        <td class="${row.aWins ? "winner" : ""}">${row.a}${row.aWins ? " ✓" : ""}</td>
                        <td class="${row.bWins ? "winner" : ""}">${row.b}${row.bWins ? " ✓" : ""}</td>
                    </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
        <div class="profile-actions">
            <button onclick="goBack()">${icon("arrowLeft", 13)}<span>Back</span></button>
            <button onclick="navigate(showBrowse, 'browseBtn')">${icon("grid", 13)}<span>Change cars</span></button>
        </div>
    `;
}
