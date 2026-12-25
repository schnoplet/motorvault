// ======================================
// Compare
// Up to three cars side by side. Cars are
// picked here, inside the Compare tab only
// — Garage and Browse never change. The
// table puts raw numbers next to each
// other: no scoring, no "better" markers.
// ======================================

let compareIds = [null, null, null];
let comparePicking = null;
let pickerEscHandler = null;

const COMPARE_ROWS = [
    ["Year", car => car.year],
    ["Horsepower", car => `${car.horsepower} hp`],
    ["Top speed", car => car.topSpeed],
    ["Engine", car => car.engine],
    ["Transmission", car => car.transmission],
    ["Drivetrain", car => car.drivetrain],
    ["Category", car => car.category],
    ["Country", car => car.country],
    ["Estimated value", car => `$${Number(car.value).toLocaleString()}`]
];

function showCompare() {
    const app = document.getElementById("app");

    function slotHtml(car, index) {
        const picking = comparePicking === index ? "picking" : "";
        if (!car) {
            return `
                <div class="compare-slot ${picking}">
                    <button class="compare-pick" data-slot="${index}">
                        ${comparePicking === index ? "Picking…" : "Select car"}
                    </button>
                </div>
            `;
        }
        return `
            <div class="compare-slot filled ${picking}" data-slot="${index}" title="Change car">
                <img src="${esc(car.image)}" alt="${esc(car.brand)} ${esc(car.model)}"
                     onerror="this.style.visibility='hidden'">
                <span class="compare-slot-name">${esc(car.model)}</span>
                <button class="compare-clear" data-slot="${index}" title="Remove from compare">&times;</button>
            </div>
        `;
    }

    function pickerHtml() {
        return `
            <div class="compare-picker-backdrop">
            <div class="compare-picker">
                <input id="compareSearch" type="text" placeholder="Search by brand or model">
                <div id="compareList" class="compare-list">
                    ${getAllCars()
                        .slice()
                        .sort((a, b) =>
                            a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
                        )
                        .map(car => `
                            <button
                                class="compare-row ${compareIds.includes(car.id) ? "disabled" : ""}"
                                data-id="${car.id}"
                                data-search="${esc(`${car.brand} ${car.model}`.toLowerCase())}"
                            >
                                <img src="${esc(car.image)}" alt="" onerror="this.style.display='none'">
                                <span>${esc(car.brand)} &middot; ${esc(car.model)}</span>
                            </button>
                        `).join("")}
                </div>
            </div>
            </div>
        `;
    }

    // The photo tiles live INSIDE the table grid as its
    // first row, so every car sits exactly above its own
    // column — one grid, one geometry, no drift. Empty
    // slots render as an empty "Select car" column.
    function panelHtml() {
        const carAt = i => getCarById(compareIds[i]);
        return `
            <div class="compare-table-wrap">
                <div class="compare-table">
                    <div class="compare-spacer"></div>
                    ${[0, 1, 2].map(i => slotHtml(carAt(i), i)).join("")}
                    <div class="compare-corner"></div>
                    ${[0, 1, 2].map(i => {
                        const car = carAt(i);
                        return car ? `
                            <div class="compare-col-head">
                                ${esc(car.brand)}
                                <strong>${esc(car.model)}</strong>
                            </div>
                        ` : `<div class="compare-col-head compare-col-empty"></div>`;
                    }).join("")}
                    ${COMPARE_ROWS.map(([label, get]) => `
                        <div class="compare-label">${label}</div>
                        ${[0, 1, 2].map(i => {
                            const car = carAt(i);
                            return `<div class="compare-cell${car ? "" : " empty"}">${car ? esc(get(car)) : ""}</div>`;
                        }).join("")}
                    `).join("")}
                </div>
            </div>
        `;
    }

    function render() {
        const cars = compareIds.map(getCarById).filter(Boolean);

        // A stale Escape handler from a previous picker must go
        if (pickerEscHandler) {
            document.removeEventListener("keydown", pickerEscHandler, true);
            pickerEscHandler = null;
        }

        // The table is ALWAYS on screen — empty slots just show
        // "Select car" tiles. Adding a car fills a column in
        // place: nothing swaps, nothing jumps.
        app.innerHTML = `
            <div class="page-head">
                <h2>Compare</h2>
            </div>
            ${panelHtml()}
            ${cars.length < 2 ? `
                <p class="compare-hint">
                    ${cars.length === 0
                        ? "Select up to three cars to see their numbers side by side."
                        : "Add one more car to start comparing."}
                </p>
            ` : ""}
            ${comparePicking !== null ? pickerHtml() : ""}
        `;

        bind();
    }

    function closePicker() {
        comparePicking = null;
        render();
    }

    function bind() {
        // The picker is a fixed overlay, so it never pushes
        // the table around. Backdrop click or Escape closes it.
        const backdrop = app.querySelector(".compare-picker-backdrop");
        if (backdrop) {
            backdrop.addEventListener("click", (event) => {
                if (event.target === backdrop) closePicker();
            });
            pickerEscHandler = (event) => {
                if (event.key !== "Escape") return;
                event.stopPropagation();
                closePicker();
            };
            document.addEventListener("keydown", pickerEscHandler, true);
        }

        // Empty slots: start picking
        app.querySelectorAll(".compare-pick").forEach(button => {
            button.addEventListener("click", () => {
                const index = Number(button.dataset.slot);
                comparePicking = comparePicking === index ? null : index;
                render();
            });
        });

        // Filled slots: click to swap (click again to
        // cancel), × to clear
        app.querySelectorAll(".compare-slot.filled").forEach(slot => {
            slot.addEventListener("click", () => {
                const index = Number(slot.dataset.slot);
                comparePicking = comparePicking === index ? null : index;
                render();
            });
        });

        app.querySelectorAll(".compare-clear").forEach(button => {
            button.addEventListener("click", (event) => {
                event.stopPropagation();
                compareIds[Number(button.dataset.slot)] = null;
                render();
            });
        });

        // Picker: live search filter and row selection
        const search = document.getElementById("compareSearch");
        const list = document.getElementById("compareList");
        if (search && list) {
            search.addEventListener("input", () => {
                const term = search.value.toLowerCase().trim();
                list.querySelectorAll(".compare-row").forEach(row => {
                    row.style.display = !term || row.dataset.search.includes(term) ? "" : "none";
                });
            });
            search.focus();

            list.querySelectorAll(".compare-row:not(.disabled)").forEach(row => {
                row.addEventListener("click", () => {
                    compareIds[comparePicking] = Number(row.dataset.id);
                    comparePicking = null;
                    render();
                });
            });
        }
    }

    render();
}
