// ======================================
// Admin Page
// ======================================

function showAdmin() {
    const app = document.getElementById("app");
    app.innerHTML = `
<div class="page-head">
    <h2>${icon("wrench", 18)}Admin</h2>
</div>
<div class="admin-grid">
    <div class="admin-card" onclick="navigate(showAddCar, null)">
        <h2>${icon("plus", 15)}Add car</h2>
    </div>
    <div class="admin-card" onclick="navigate(showEditCars, null)">
        <h2>${icon("edit", 15)}Edit cars</h2>
    </div>
    <div class="admin-card" onclick="navigate(showDeleteCars, null)">
        <h2>${icon("trash", 15)}Delete cars</h2>
    </div>
    <div class="admin-card" onclick="navigate(showDatabase, null)">
        <h2>${icon("database", 15)}Database</h2>
    </div>
</div>
`;
}
