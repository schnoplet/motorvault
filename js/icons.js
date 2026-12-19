// ======================================
// Icon Library
// Hand-drawn stroke icons (24px grid,
// 1.6px stroke) so the interface never
// falls back on emoji. Use:
//   icon("heart")        -> inline SVG string
//   brandMonogram("Ferrari") -> styled initial tile
// ======================================

const ICONS = {
    // Navigation
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.2 8.8-2.1 4.3-4.3 2.1 2.1-4.3z"/>',
    vault: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8.5 19v-3M12 19v-3M15.5 19v-3"/><path d="M4 12h2.5M17.5 12H20"/><circle cx="12" cy="10.5" r="2.2"/>',
    heart: '<path d="M12 19.5s-7.5-4.7-7.5-9.7a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5-7.5 9.7-7.5 9.7z"/>',
    star: '<path d="m12 4.5 2.3 4.7 5.2.8-3.7 3.6.9 5.1-4.7-2.4-4.7 2.4.9-5.1L4.5 10l5.2-.8z"/>',
    chart: '<path d="M5 20V9M12 20V4M19 20v-7"/>',
    scale: '<path d="M12 4v16M4 8h16"/><path d="m6.5 8-2.8 6a3.1 3.1 0 0 0 5.6 0zM17.5 8l-2.8 6a3.1 3.1 0 0 0 5.6 0z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5H4.5a3.5 3.5 0 0 0 3.5 4M16 5h3.5a3.5 3.5 0 0 1-3.5 4"/><path d="M12 13v4M8.5 20h7"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.4M12 18.1v2.4M20.5 12h-2.4M5.9 12H3.5M18 6l-1.7 1.7M7.7 16.3 6 18M18 18l-1.7-1.7M7.7 7.7 6 6"/>',
    wrench: '<path d="M14.5 6.5a4.5 4.5 0 0 0-5.9 5.9L4 17l3 3 4.6-4.6a4.5 4.5 0 0 0 5.9-5.9L14 13l-3-3z"/>',

    // Spec + action glyphs
    bolt: '<path d="M13 3 5.5 13.5H11L9.8 21 18 10.5h-5.5z"/>',
    calendar: '<rect x="4.5" y="5.5" width="15" height="15" rx="2"/><path d="M4.5 10h15M8.5 3.5v3M15.5 3.5v3"/>',
    tag: '<path d="M4 12.5V5a1 1 0 0 1 1-1h7.5L20 11.5a1.4 1.4 0 0 1 0 2L13.5 20a1.4 1.4 0 0 1-2 0z"/><circle cx="8.2" cy="8.2" r="1.2"/>',
    gauge: '<path d="M4.5 15.5a8 8 0 1 1 15 0"/><path d="M12 15.5 15.5 9"/><circle cx="12" cy="15.5" r="1.3"/>',
    cog: '<circle cx="12" cy="12" r="2.6"/><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5v2.8M12 16.7v2.8M19.5 12h-2.8M7.3 12H4.5"/>',
    road: '<path d="M5 20 8 4M19 20 16 4"/><path d="M12 5v2M12 10.5v2M12 16v2"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.3 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.3-3.8-8.5s1.2-6.1 3.8-8.5z"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    edit: '<path d="m14.5 5 4.5 4.5L9 19.5H4.5V15z"/>',
    trash: '<path d="M5.5 7h13M9.5 7V5h5v2M7.5 7l.8 13h7.4l.8-13"/><path d="M10.5 10.5v6M13.5 10.5v6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/>',
    close: '<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    arrowLeft: '<path d="M10.5 6 4.5 12l6 6M4.5 12H19"/>',
    arrowRight: '<path d="m13.5 6 6 6-6 6M19.5 12H5"/>',
    chevronDown: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
    database: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/><path d="M4.5 5.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6"/><path d="M4.5 11.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6"/>',
    layers: '<path d="m12 3.5 8.5 4.5L12 12.5 3.5 8z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5"/>',
    flame: '<path d="M12 3.5c.5 3-1.5 4.7-2.8 6.5-1.2 1.7-1.9 3.1-1.9 4.9a4.7 4.7 0 0 0 9.4 0c0-1.5-.5-2.7-1.3-3.9-.5 1-1.2 1.6-2.1 2 .5-2.9-.1-6.7-1.3-9.5z"/>',
    award: '<circle cx="12" cy="9" r="4.5"/><path d="m9.5 13-1.5 7 4-2 4 2-1.5-7"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 2-.8 2-1.8 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.3 0-1 .8-1.8 2-1.8h2a4.5 4.5 0 0 0 4.5-4.5C21.3 6 17 3.5 12 3.5z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/>',
    download: '<path d="M12 4v10M7.5 10.5 12 14.5l4.5-4M4.5 17.5V19a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-1.5"/>',
    upload: '<path d="M12 14.5v-10M7.5 8 12 4l4.5 4M4.5 17.5V19a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-1.5"/>',
    flag: '<path d="M6 20V4M6 4.5c2-1.3 4-1.3 6 0s4 1.3 6 0V13c-2 1.3-4 1.3-6 0s-4-1.3-6 0"/>',
    crosshair: '<circle cx="12" cy="12" r="7.5"/><path d="M12 2.5V7M12 17v4.5M2.5 12H7M17 12h4.5"/>',
    book: '<path d="M5 4.5A2 2 0 0 1 7 3h12v18H7a2 2 0 0 1-2-2z"/><path d="M5 17.5A2 2 0 0 1 7 15.5h12"/>',
    sliders: '<path d="M5.5 5v5M5.5 14v5M12 5v8M12 17v2M18.5 5v2M18.5 11v8"/><circle cx="5.5" cy="12" r="1.8"/><circle cx="12" cy="15" r="1.8"/><circle cx="18.5" cy="9" r="1.8"/>',
    shuffle: '<path d="M16 4h4.5v4.5M20.5 4 4 20.5"/><path d="M20.5 15.5V20H16M15 15l5.5 5.5M4 4l5.5 5.5"/>',
};

function icon(name, size = 16) {
    const body = ICONS[name] || ICONS.grid;
    return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

// Two-letter monogram for brands, used on manufacturer pages
function brandMonogram(brand) {
    const initials = brand
        .split(/\s+/)
        .map(w => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    return initials;
}
