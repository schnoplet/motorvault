// ======================================
// Wishlist
// ======================================

function showWishlist() {
    const app = document.getElementById("app");
    const count = getWishlistCount();
    const value = getWishlistValue();

    app.innerHTML = `
        <div class="page-head">
            <h2>${icon("heart", 18)}Wishlist</h2>
            ${count ? `<p>${count} ${count === 1 ? "car" : "cars"} · $${value.toLocaleString()}</p>` : ""}
        </div>
        <div id="wishlistGrid" class="car-grid"></div>
    `;

    const wishlistGrid = document.getElementById("wishlistGrid");

    function renderWishlist(carList) {
        wishlistGrid.innerHTML = "";
        if (carList.length === 0) {
            wishlistGrid.innerHTML = `
                <div class="empty-state">
                    ${icon("heart", 26)}
                    <h2>Nothing saved yet</h2>
                    <p>Use the heart button on any car.</p>
                    <button onclick="navigate(showBrowse, 'browseBtn')">${icon("grid", 13)}<span>Browse cars</span></button>
                </div>
            `;
            return;
        }
        carList.forEach(car => {
            wishlistGrid.appendChild(
                createCarCard(car, {
                    showRemoveWishlist: true,
                    showGarage: true
                })
            );
        });
    }

    renderWishlist(getWishlistCars());
}
