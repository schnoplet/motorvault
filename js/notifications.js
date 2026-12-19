// ======================================
// Notifications
// Toasts stack vertically instead of
// overlapping each other.
// ======================================

function showNotification(message) {
    const existing = document.querySelectorAll(".notification");
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    // Stack below any notifications already on screen
    notification.style.bottom = `${20 + existing.length * 58}px`;
    document.body.appendChild(notification);

    requestAnimationFrame(() => notification.classList.add("show"));

    setTimeout(() => {
        notification.classList.remove("show");
        setTimeout(() => notification.remove(), 300);
    }, 2200);
}
