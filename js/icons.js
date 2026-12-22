// ======================================
// Icon Library
// A deliberately tiny set: the garage
// glyph (user-supplied SVG Repo artwork),
// a grid for Browse, search and back.
// Everything else in the UI is plain text.
//   icon("garage") -> inline SVG string
//   brandMonogram("Ferrari") -> "FE"
// ======================================

// Private Garage artwork, via SVG Repo
// (www.svgrepo.com/svg/26384/private-garage),
// SVG Repo License. Drawn fill-first, so it
// gets its own viewBox and fill rendering.
const GARAGE_PATHS = `
    <path d="M196.979,146.785c-1.091,0-2.214,0.157-3.338,0.467l-4.228,1.165l-6.229-15.173c-3.492-8.506-13.814-15.426-23.01-15.426H91.808c-9.195,0-19.518,6.921-23.009,15.427l-6.218,15.145l-4.127-1.137c-1.124-0.31-2.247-0.467-3.338-0.467c-5.485,0-9.467,3.935-9.467,9.356c0,5.352,3.906,9.858,9.2,11.211c-2.903,8.017-5.159,20.034-5.159,27.929v32.287c0,6.893,5.607,12.5,12.5,12.5h4.583c6.893,0,12.5-5.607,12.5-12.5v-6.04h93.435v6.04c0,6.893,5.607,12.5,12.5,12.5h4.585c6.893,0,12.5-5.607,12.5-12.5v-32.287c0-7.887-2.252-19.888-5.15-27.905c5.346-1.32,9.303-5.85,9.303-11.235C206.445,150.72,202.464,146.785,196.979,146.785z M70.352,159.384l10.161-24.754c2.089-5.088,8.298-9.251,13.798-9.251h63.363c5.5,0,11.709,4.163,13.798,9.251l10.161,24.754c2.089,5.088-0.702,9.251-6.202,9.251H76.554C71.054,168.635,68.263,164.472,70.352,159.384z M97.292,199.635c0,2.75-2.25,5-5,5H71.554c-2.75,0-5-2.25-5-5v-8.271c0-2.75,2.25-5,5-5h20.738c2.75,0,5,2.25,5,5V199.635z M185.203,199.635c0,2.75-2.25,5-5,5h-20.736c-2.75,0-5-2.25-5-5v-8.271c0-2.75,2.25-5,5-5h20.736c2.75,0,5,2.25,5,5V199.635z"/>
    <path d="M246.545,71.538L131.625,4.175c-1.525-0.894-3.506-1.386-5.578-1.386c-2.072,0-4.053,0.492-5.578,1.386L5.549,71.538C2.386,73.392,0,77.556,0,81.223v160.582c0,4.135,3.364,7.5,7.5,7.5h12.912c4.136,0,7.5-3.365,7.5-7.5V105.917c0-1.378,1.121-2.5,2.5-2.5h191.268c1.379,0,2.5,1.122,2.5,2.5v135.888c0,4.135,3.364,7.5,7.5,7.5h12.913c4.136,0,7.5-3.365,7.5-7.5V81.223C252.094,77.556,249.708,73.392,246.545,71.538z"/>
`;

const ICONS = {
    garage: {
        viewBox: "0 0 252.094 252.094",
        fill: true,
        body: GARAGE_PATHS
    },
    grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    compare: '<path d="M4 8.5h12.5M13.5 5.5l3 3-3 3"/><path d="M20 15.5H7.5M10.5 12.5l-3 3 3 3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/>',
    arrowLeft: '<path d="M10.5 6 4.5 12l6 6M4.5 12H19"/>'
};

function icon(name, size = 16) {
    const def = ICONS[name] || ICONS.grid;
    if (def && def.fill) {
        return `<svg class="icon" width="${size}" height="${size}" viewBox="${def.viewBox}" fill="currentColor" aria-hidden="true">${def.body}</svg>`;
    }
    return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${def}</svg>`;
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
