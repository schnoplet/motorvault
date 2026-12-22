// ======================================
// Main Application Controller
// - Boots the app into the Garage
// - Central navigation with a history
//   stack (so "Back" works from anywhere)
// - refreshCurrentPage() re-renders the
//   active page after data changes
// - Escape walks back through history
// - The nav bar is invisible unless the
//   pointer comes near it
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
    const previous = pageHistory.pop() || { renderer: showGarage, id: "garageBtn" };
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

// Restart the crossfade on the page container. Resetting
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

// --------------------------------------
// Proximity-revealed nav bar
// The bar sits out of sight until the
// pointer comes close to it, then fades
// in. Move away and it fades back out.
// --------------------------------------

const NAV_REVEAL_DISTANCE = 140;

function initNavAutoHide() {
    const rail = document.querySelector(".sidebar");
    if (!rail) return;

    // Touch devices have no pointer to approach
    // with, so their bar simply stays put.
    if (window.matchMedia("(hover: none)").matches) {
        document.body.classList.remove("nav-hidden");
        return;
    }

    let visible = false;

    function showNav() {
        if (visible) return;
        visible = true;
        document.body.classList.remove("nav-hidden");
    }

    function hideNav() {
        if (!visible) return;
        visible = false;
        document.body.classList.add("nav-hidden");
    }

    function updateFromPointer(event) {
        const rect = rail.getBoundingClientRect();
        const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
        const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
        const distance = Math.hypot(dx, dy);
        if (distance <= NAV_REVEAL_DISTANCE) showNav();
        else hideNav();
    }

    document.addEventListener("pointermove", updateFromPointer, { passive: true });

    // Leaving the window always parks the bar out of sight
    document.addEventListener("mouseleave", hideNav);

    // Keyboard users: keep the bar up while its buttons hold focus
    rail.addEventListener("focusin", showNav);
    rail.addEventListener("focusout", () => {
        if (!rail.contains(document.activeElement)) hideNav();
    });

    // Start out of sight: mark visible=true so the
    // first hideNav() actually applies the class
    visible = true;
    hideNav();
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
    const navIcons = {
        garageBtn: "garage",
        browseBtn: "grid",
        compareBtn: "compare"
    };

    const routes = {
        garageBtn: showGarage,
        browseBtn: showBrowse,
        compareBtn: showCompare
    };

    Object.entries(routes).forEach(([buttonId, page]) => {
        const button = document.getElementById(buttonId);
        if (!button) return;
        const slot = button.querySelector(".icon-slot");
        if (slot) slot.outerHTML = icon(navIcons[buttonId] || "grid", 24);
        button.addEventListener("click", () => navigate(page, buttonId));
    });

    initNavAutoHide();

    currentPageRenderer = showGarage;
    currentPageId = "garageBtn";
    setActiveSidebar("garageBtn");
    showGarage();
});
