// ======================================
// Main Application Controller
// - Boots the app
// - Central navigation with a history
//   stack (so "Back" works from anywhere)
// - refreshCurrentPage() re-renders the
//   active page after data changes
// - Escape walks back through history
// ======================================

let currentPageRenderer = null;
let currentPageId = null;
const pageHistory = [];

function navigate(renderer, pageId = null) {
    if (typeof renderer !== "function") return;
    if (currentPageRenderer) {
        pageHistory.push({ renderer: currentPageRenderer, id: currentPageId });
        if (pageHistory.length > 30) pageHistory.shift();
    }
    currentPageRenderer = renderer;
    currentPageId = pageId;
    if (pageId !== null) setActiveSidebar(pageId);
    resetScroll();
    renderer();
    playPageAnimation();
}

function goBack() {
    const previous = pageHistory.pop() || { renderer: showDashboard, id: "dashboardBtn" };
    currentPageRenderer = previous.renderer;
    currentPageId = previous.id;
    if (previous.id !== null) setActiveSidebar(previous.id);
    resetScroll();
    previous.renderer();
    playPageAnimation();
}

// On desktop the page scrolls inside .content (the document itself
// is locked); on mobile the document scrolls. Reset both on every
// navigation so pages always open at the top.
function resetScroll() {
    window.scrollTo(0, 0);
    const content = document.querySelector(".content");
    if (content) content.scrollTop = 0;
}

function refreshCurrentPage() {
    if (typeof currentPageRenderer === "function") {
        currentPageRenderer();
    }
}

// Restart the entry animation on the page container. Resetting
// offsetWidth forces the CSS animation to run again.
function playPageAnimation() {
    const app = document.getElementById("app");
    if (!app) return;
    app.classList.remove("page-anim");
    void app.offsetWidth;
    app.classList.add("page-anim");
}

function setActiveSidebar(pageId) {
    document.querySelectorAll(".sidebar button").forEach(button => {
        button.classList.toggle("active", button.id === pageId);
    });
}

// Escape walks back one page, but never while you are typing
// in a field or have no history to walk back into.
document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const tag = document.activeElement
        ? document.activeElement.tagName.toLowerCase()
        : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (pageHistory.length === 0) return;
    goBack();
});

document.addEventListener("DOMContentLoaded", () => {
    // Sidebar icons
    const navIcons = {
        dashboardBtn: "home",
        browseBtn: "grid",
        exploreBtn: "compass",
        compareBtn: "scale",
        garageBtn: "vault",
        wishlistBtn: "heart",
        settingsBtn: "gear",
        adminBtn: "wrench"
    };

    const routes = {
        dashboardBtn: showDashboard,
        browseBtn: showBrowse,
        exploreBtn: showExplore,
        compareBtn: showCompare,
        garageBtn: showGarage,
        wishlistBtn: showWishlist,
        settingsBtn: showSettings,
        adminBtn: showAdmin
    };

    Object.entries(routes).forEach(([buttonId, page]) => {
        const button = document.getElementById(buttonId);
        if (!button) return;
        const slot = button.querySelector(".icon-slot");
        if (slot) slot.outerHTML = icon(navIcons[buttonId] || "grid");
        button.addEventListener("click", () => navigate(page, buttonId));
    });

    // Apply persisted accent colour before first render
    if (typeof applyAccentColour === "function") {
        applyAccentColour();
    }

    currentPageRenderer = showDashboard;
    currentPageId = "dashboardBtn";
    setActiveSidebar("dashboardBtn");
    showDashboard();
});
