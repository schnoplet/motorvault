// ======================================
// Manufacturer Database
// ======================================

const manufacturers = {
    Ferrari: {
        country: "Italy",
        founded: 1939,
        founder: "Enzo Ferrari",
        headquarters: "Maranello, Italy",
        colour: "#DC0000",
        famous: "Formula 1 team and V12 road cars",
        history: `Founded as Auto Avio Costruzioni, Ferrari built its first car in 1947 and has run a Formula 1 team since the championship began in 1950.`
    },

    Porsche: {
        country: "Germany",
        founded: 1931,
        founder: "Ferdinand Porsche",
        headquarters: "Stuttgart, Germany",
        colour: "#B12B28",
        famous: "Sports cars, most famously the 911",
        history: `The 911 has been in continuous production since 1964. Porsche also holds the record for most overall wins at Le Mans, with 19.`
    },

    McLaren: {
        country: "United Kingdom",
        founded: 1963,
        founder: "Bruce McLaren",
        headquarters: "Woking, England",
        colour: "#FF8700",
        famous: "Racing team turned supercar maker",
        history: `Bruce McLaren entered his first Formula 1 race in 1966. The road car division arrived decades later, launching the MP4-12C in 2011, and every model since is built around a carbon fibre tub.`
    },

    Lamborghini: {
        country: "Italy",
        founded: 1963,
        founder: "Ferruccio Lamborghini",
        headquarters: "Sant'Agata Bolognese, Italy",
        colour: "#D4AF37",
        famous: "V12 supercars",
        history: `Lamborghini was created to rival Ferrari. The company quickly became famous for dramatic styling and naturally aspirated V12 engines.`
    },

    Bugatti: {
        country: "France",
        founded: 1909,
        founder: "Ettore Bugatti",
        headquarters: "Molsheim, France",
        colour: "#0055FF",
        famous: "Speed record cars",
        history: `Ettore Bugatti built cars in Molsheim from 1909. The Veyron put over 1,000 hp in a road car in 2005, and the Chiron pushed that past 1,500 hp.`
    },

    Koenigsegg: {
        country: "Sweden",
        founded: 1994,
        founder: "Christian von Koenigsegg",
        headquarters: "Ängelholm, Sweden",
        colour: "#777777",
        famous: "Record-chasing hypercars",
        history: `Founded in 1994 by Christian von Koenigsegg, the company builds in Ängelholm and took the production car top speed record to 447 km/h with the Agera RS in 2017.`
    },

    Pagani: {
        country: "Italy",
        founded: 1992,
        founder: "Horacio Pagani",
        headquarters: "San Cesario sul Panaro, Italy",
        colour: "#666666",
        famous: "Hand-built carbon fibre hypercars",
        history: `Horacio Pagani ran Lamborghini's composite department before founding his own firm in 1992. Every car is assembled by hand in San Cesario sul Panaro.`,
    },

    Lexus: {
        country: "Japan",
        founded: 1989,
        founder: "Toyota Motor Corporation",
        headquarters: "Nagoya, Japan",
        colour: "#444444",
        famous: "Toyota's luxury division",
        history: `Toyota started Lexus in 1989 with the LS 400. The division's one supercar, the LFA, was built in a dedicated works with a carbon fibre frame.`
    }
};

// Export for Node-based tests (ignored by the browser)
if (typeof module !== "undefined" && module.exports) {
    module.exports.manufacturers = manufacturers;
}
