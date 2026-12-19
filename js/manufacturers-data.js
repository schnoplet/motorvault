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
    },

    "Aston Martin": {
        country: "United Kingdom",
        founded: 1913,
        founder: "Lionel Martin, Robert Bamford",
        headquarters: "Gaydon, England",
        colour: "#2f6f6d",
        famous: "GTs and James Bond's car of choice",
        history: `Founded in 1913, Aston Martin has raced at Le Mans and survived seven bankruptcies. The Valkyrie project took the company into Formula One-derived hypercars.`
    },

    "Mercedes-AMG": {
        country: "Germany",
        founded: 1967,
        founder: "Hans Werner Aufrecht, Erhard Melcher",
        headquarters: "Affalterbach, Germany",
        colour: "#2a2a2a",
        famous: "Hand-built performance engines",
        history: `AMG started as an engine tuning workshop in 1967 and became Mercedes' performance division. The ONE brought a Formula One power unit to the road.`
    },

    "Mercedes-Benz": {
        country: "Germany",
        founded: 1926,
        founder: "Karl Benz, Gottlieb Daimler",
        headquarters: "Stuttgart, Germany",
        colour: "#8a8f98",
        famous: "The 300 SL and a century of firsts",
        history: `Mercedes-Benz traces back to the first petrol car in 1886. The 300 SL of 1954 introduced gullwing doors and direct petrol injection.`
    },

    Jaguar: {
        country: "United Kingdom",
        founded: 1935,
        founder: "William Lyons",
        headquarters: "Coventry, England",
        colour: "#9d7a45",
        famous: "E-Type, D-Type and XJ220",
        history: `Jaguar won Le Mans five times in the 1950s with the C-Type and D-Type. The XJ220 held the production speed record in 1992.`
    },

    Nissan: {
        country: "Japan",
        founded: 1933,
        founder: "Yoshisuke Aikawa",
        headquarters: "Yokohama, Japan",
        colour: "#c3002f",
        famous: "Skyline GT-R and GT-R",
        history: `The Skyline GT-R earned the name Godzilla on the racetracks of the 1990s. The R35 carried the GT-R name from 2007 onward.`
    },

    Ford: {
        country: "United States",
        founded: 1903,
        founder: "Henry Ford",
        headquarters: "Dearborn, United States",
        colour: "#1d4f91",
        famous: "The GT40's Le Mans streak",
        history: `Ford built the GT40 to beat Ferrari at Le Mans in the 1960s and won four times. The modern GT carried the story on with a class win in 2016.`
    },

    Dodge: {
        country: "United States",
        founded: 1900,
        founder: "Horace Dodge, John Dodge",
        headquarters: "Auburn Hills, United States",
        colour: "#b31942",
        famous: "V10 muscle, the Viper",
        history: `Dodge built its first car in 1914. The Viper arrived in 1992 with an 8.4-litre V10 and almost nothing else between driver and road.`
    },

    Audi: {
        country: "Germany",
        founded: 1909,
        founder: "August Horch",
        headquarters: "Ingolstadt, Germany",
        colour: "#b8b8b8",
        famous: "Quattro all-wheel drive",
        history: `Audi pioneered quattro all-wheel drive in rallying in the 1980s. The R8 put a V10 behind the driver in a mid-engine supercar from 2006.`
    },

    Maserati: {
        country: "Italy",
        founded: 1914,
        founder: "Alfieri Maserati",
        headquarters: "Modena, Italy",
        colour: "#1a2a5e",
        famous: "Racing pedigree and the MC12",
        history: `The Maserati brothers built racing cars in Bologna from 1914. The MC12 of 2004 homologated a GT1 racer that dominated the FIA GT championship.`
    }
};

// Export for Node-based tests (ignored by the browser)
if (typeof module !== "undefined" && module.exports) {
    module.exports.manufacturers = manufacturers;
}
