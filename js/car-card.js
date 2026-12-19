// ======================================
// Car Cards
// One photo-led component used by Browse,
// Garage, Manufacturer pages and the car
// profile. Just a photo, a brand and a
// model; the action button slides up over
// the photo on hover and the card never
// shows prices or stats.
// ======================================

function getBrandColor(brand) {
    const info = typeof manufacturers !== "undefined" ? manufacturers[brand] : null;
    return info ? info.colour : "#555555";
}

function createCarCard(car, options = {}) {
    const { showGarage = false, showRemoveGarage = false } = options;

    const card = document.createElement("div");
    card.className = "car-card";
    card.dataset.carId = car.id;
    card.tabIndex = 0;

    const owned = isInGarage(car.id);

    card.innerHTML = `
        <div class="car-media">
            <img
                class="car-image"
                src="${esc(car.image)}"
                alt="${esc(car.brand)} ${esc(car.model)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='assets/images/no-image.svg'"
            >
            <div class="card-buttons"></div>
        </div>
        <div class="car-body">
            <div class="car-brand clickable-brand" title="View ${esc(car.brand)}">${esc(car.brand)}</div>
            <div class="car-model">${esc(car.model)}</div>
        </div>
    `;

    const buttonArea = card.querySelector(".card-buttons");

    function addButton(label, className, onClick) {
        const btn = document.createElement("button");
        btn.className = className;
        btn.textContent = label;
        btn.onclick = (e) => {
            e.stopPropagation();
            onClick();
        };
        buttonArea.appendChild(btn);
        return btn;
    }

    if (showGarage) {
        addButton(
            owned ? "In garage" : "Add to garage",
            owned ? "card-btn active" : "card-btn",
            () => {
                if (isInGarage(car.id)) removeFromGarage(car.id);
                else addToGarage(car.id);
                refreshCurrentPage();
            }
        );
    }

    if (showRemoveGarage) {
        addButton(
            "Remove",
            "card-btn card-btn-danger",
            () => {
                removeFromGarage(car.id);
                refreshCurrentPage();
            }
        );
    }

    // Clicking the card opens the car profile;
    // clicking the brand opens the manufacturer page.
    card.addEventListener("click", (event) => {
        if (event.target.closest(".clickable-brand")) {
            event.stopPropagation();
            navigate(() => showManufacturer(car.brand), null);
            return;
        }
        if (event.target.closest("button")) return;
        navigate(() => showProfile(car.id), null);
    });

    // Keyboard support: Enter opens the profile
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.target.closest("button")) {
            navigate(() => showProfile(car.id), null);
        }
    });

    return card;
}
