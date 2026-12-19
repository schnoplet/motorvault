// ======================================
// Settings
// - Working accent colour (CSS variable)
// - Export / import collection backups
// ======================================

const ACCENT_COLOURS = [
    { id: "blue",   label: "Racing Blue",    colour: "#6d8dff" },
    { id: "red",    label: "Rosso",          colour: "#ff6b5e" },
    { id: "orange", label: "Papaya",         colour: "#ff9f43" },
    { id: "green",  label: "Verde",          colour: "#3ddc97" },
    { id: "violet", label: "Violet",         colour: "#a78bfa" }
];

function getAccentColour() {
    return localStorage.getItem("accentColour") || "blue";
}

function setAccentColour(id) {
    localStorage.setItem("accentColour", id);
    applyAccentColour();
    showNotification("Accent colour saved");
    refreshCurrentPage();
}

function applyAccentColour() {
    const accent = ACCENT_COLOURS.find(c => c.id === getAccentColour()) || ACCENT_COLOURS[0];
    document.documentElement.style.setProperty("--accent", accent.colour);
}

function showSettings() {
    const app = document.getElementById("app");
    const currentAccent = ACCENT_COLOURS.find(c => c.id === getAccentColour()) || ACCENT_COLOURS[0];

    app.innerHTML = `
<div class="page-head">
    <h2>${icon("gear", 18)}Settings</h2>
</div>

<div class="settings-card">
    <h3>${icon("palette", 14)}Accent colour</h3>
    <p>Current colour: <strong style="color:var(--text);">${currentAccent.label}</strong></p>
    <div class="accent-swatches">
        ${ACCENT_COLOURS.map(c => `
        <button
            class="accent-swatch ${c.id === getAccentColour() ? "active" : ""}"
            style="--swatch:${c.colour};"
            title="${esc(c.label)}"
            onclick="setAccentColour('${c.id}')">
        </button>
        `).join("")}
    </div>
</div>

<div class="settings-card">
    <h3>${icon("user", 14)}Collector name</h3>
    <div style="display:flex; gap:8px; margin-top:10px; max-width:340px;">
        <input id="collectorNameInput" placeholder="Your name" value="${esc(getCollectorName())}" style="flex:1;">
        <button id="saveNameBtn">Save</button>
    </div>
</div>

<div class="settings-card">
    <h3>${icon("database", 14)}Backup and restore</h3>
    <p>Your data is saved in this browser only. Export a backup file to keep it safe.</p>
    <button id="exportBtn">${icon("download", 13)}<span>Export collection</span></button>
    <button id="importBtn">${icon("upload", 13)}<span>Import collection</span></button>
    <input type="file" id="importFile" accept="application/json" hidden>
</div>

<div class="settings-card">
    <h3>${icon("layers", 14)}Data</h3>
    <button id="resetGarageBtn">Reset garage</button>
    <button id="resetWishlistBtn">Reset wishlist</button>
</div>

<div class="settings-card danger-zone">
    <h3>${icon("flame", 14)}Danger zone</h3>
    <p>Deletes all data in this browser. Export a backup first.</p>
    <button id="resetAllBtn" class="danger-button">Reset everything</button>
</div>
    `;

    document.getElementById("saveNameBtn").addEventListener("click", () => {
        const name = document.getElementById("collectorNameInput").value.trim();
        if (name === "") {
            showNotification("Enter a name first");
            return;
        }
        setCollectorName(name);
        showNotification("Collector name saved");
    });

    document.getElementById("exportBtn").addEventListener("click", exportCollection);
    document.getElementById("importBtn").addEventListener("click", () => {
        document.getElementById("importFile").click();
    });
    document.getElementById("importFile").addEventListener("change", importCollection);

    document.getElementById("resetGarageBtn").addEventListener("click", () => {
        if (!confirm("Empty your garage?")) return;
        garage = [];
        saveStorage();
        showNotification("Garage cleared");
    });

    document.getElementById("resetWishlistBtn").addEventListener("click", () => {
        if (!confirm("Clear your wishlist?")) return;
        wishlist = [];
        saveStorage();
        showNotification("Wishlist cleared");
    });

    document.getElementById("resetAllBtn").addEventListener("click", () => {
        if (!confirm("Reset ALL data? This cannot be undone.")) return;
        localStorage.clear();
        wishlist = [];
        garage = [];
        customCars = [];
        carEdits = {};
        collectorName = "Collector";
        showNotification("Everything reset");
        navigate(showDashboard, "dashboardBtn");
    });
}

function exportCollection() {
    const backup = {
        app: "MotorVault",
        version: 5,
        exportedAt: new Date().toISOString(),
        collectorName: getCollectorName(),
        wishlist,
        garage,
        customCars,
        carEdits,
        garageTheme: getGarageTheme(),
        accentColour: getAccentColour()
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "motorvault-backup.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showNotification("Backup downloaded");
}

function importCollection(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(reader.result);
            if (!data || data.app !== "MotorVault") {
                showNotification("That file is not a MotorVault backup");
                return;
            }
            if (!confirm(`Import collection for "${data.collectorName || "Collector"}"? This replaces your current data.`)) {
                return;
            }
            localStorage.setItem("wishlist", JSON.stringify(data.wishlist || []));
            localStorage.setItem("garage", JSON.stringify(data.garage || []));
            localStorage.setItem("customCars", JSON.stringify(data.customCars || []));
            localStorage.setItem("carEdits", JSON.stringify(data.carEdits || {}));
            localStorage.setItem("collectorName", data.collectorName || "Collector");
            if (data.garageTheme) localStorage.setItem("garageTheme", data.garageTheme);
            if (data.accentColour) localStorage.setItem("accentColour", data.accentColour);
            showNotification("Collection imported. Reloading");
            setTimeout(() => location.reload(), 800);
        } catch (err) {
            showNotification("Could not read that file");
        }
    };
    reader.readAsText(file);
    event.target.value = "";
}
