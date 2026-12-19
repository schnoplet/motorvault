// ======================================
// Car Cards
// One photo-led component used by Browse,
// Explore, Wishlist, Manufacturer pages
// and the Admin screens.
// ======================================

function getBrandColor(brand) {
    const info = typeof manufacturers !== "undefined" ? manufacturers[brand] : null;
    return info ? info.colour : "#6d8dff";
}

function getRarityClass(rarity) {
    return String(rarity || "").toLowerCase();
}

function carMedia(car) {
    return `
        <div class="car-media">
            <img
                class="car-image"
                src="${esc(car.image)}"
                alt="${esc(car.brand)} ${esc(car.model)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='assets/images/no-image.svg'"
            >
            <span class="rarity-pill ${getRarityClass(car.rarity)}">${esc(car.rarity)}</span>
            <span class="brand-accent" style="background:${getBrandColor(car.brand)};"></span>
        </div>
    `;
}

function createCarCard(car, options = {}) {
    const {
        showWishlist = false,
        showGarage = false,
        showRemoveWishlist = false,
        showRemoveGarage = false
    } = options;

    const card = document.createElement("div");
    card.className = "car-card";
    card.dataset.carId = car.id;

    const owned = isInGarage(car.id);
    const wished = isInWishlist(car.id);

    card.innerHTML = `
        ${carMedia(car)}
        <div class="car-body">
            <div class="car-topline">
                <span class="car-brand clickable-brand" title="View ${esc(car.brand)}">${esc(car.brand)}</span>
                <span class="car-value">$${Number(car.value).toLocaleString()}</span>
            </div>
            <div class="car-model">${esc(car.model)}</div>
            <div class="car-specs">
                <span>${icon("calendar", 12)}${esc(car.year)}</span>
                <span>${icon("bolt", 12)}${esc(car.horsepower)} hp</span>
                <span>${icon("gauge", 12)}${esc(car.topSpeed)}</span>
            </div>
            <div class="card-buttons"></div>
        </div>
    `;

    const buttonArea = card.querySelector(".card-buttons");

    function addButton(label, className, iconName, onClick) {
        const btn = document.createElement("button");
        btn.className = className;
        btn.innerHTML = `${icon(iconName, 13)}<span>${label}</span>`;
        btn.title = label;
        btn.onclick = (e) => {
            e.stopPropagation();
            onClick();
        };
        buttonArea.appendChild(btn);
        return btn;
    }

    if (showWishlist) {
        addButton(
            wished ? "Saved" : "Wishlist",
            wished ? "card-btn active" : "card-btn",
            "heart",
            () => {
                if (isInWishlist(car.id)) {
                    removeFromWishlist(car.id);
                    showNotification(`${car.model} removed from wishlist`);
                } else {
                    addToWishlist(car.id);
                    showNotification(`${car.model} added to your wishlist`);
                }
                refreshCurrentPage();
            }
        );
    }

    if (showGarage) {
        addButton(
            owned ? "Owned" : "Add",
            owned ? "card-btn active" : "card-btn card-btn-primary",
            owned ? "check" : "plus",
            () => {
                if (isInGarage(car.id)) {
                    removeFromGarage(car.id);
                    showNotification(`${car.model} removed from garage`);
                } else {
                    addToGarage(car.id);
                    showNotification(`${car.model} added to your garage`);
                }
                refreshCurrentPage();
            }
        );
    }

    addButton(
        isComparing(car.id) ? "Selected" : "Compare",
        isComparing(car.id) ? "card-btn active" : "card-btn",
        "scale",
        () => {
            toggleCompare(car.id);
            refreshCurrentPage();
        }
    );

    if (showRemoveWishlist) {
        addButton("Remove", "card-btn card-btn-danger", "close", () => {
            removeFromWishlist(car.id);
            showNotification(`Removed ${car.model}`);
            refreshCurrentPage();
        });
    }

    if (showRemoveGarage) {
        addButton("Remove", "card-btn card-btn-danger", "close", () => {
            removeFromGarage(car.id);
            showNotification(`Sold ${car.model}`);
            refreshCurrentPage();
        });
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

    return card;
}
