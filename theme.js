const art = document.getElementById("art");
const artNameSelect = document.getElementById("artName");
const randomArtCheckbox = document.getElementById("randomArt");
const accentColorCheckbox = document.getElementById("artAccentColor");
const clockElement = document.getElementById("clock");
const clockFontSelect = document.getElementById("clockFont");

const THEME_SETTINGS_KEY = "themeSettings";

let currentArt = undefined;

const clockFontOptions = [
    { name: "Orbitron", family: "'Orbitron', sans-serif" },
    { name: "DSEG7 Classic", family: "'DSEG7-Classic', monospace" },
    { name: "Share Tech Mono", family: "'Share Tech Mono', monospace" },
    { name: "VT323", family: "'VT323', monospace" },
    { name: "Oxanium", family: "'Oxanium', sans-serif" },
    { name: "Major Mono Display", family: "'Major Mono Display', monospace" },
    { name: "Audiowide", family: "'Audiowide', sans-serif" },
    { name: "Rajdhani", family: "'Rajdhani', sans-serif" },
    { name: "Teko", family: "'Teko', sans-serif" },
    { name: "Electrolize", family: "'Electrolize', sans-serif" },
    { name: "Michroma", family: "'Michroma', sans-serif" },
    { name: "Nova Mono", family: "'Nova Mono', monospace" },
    { name: "Aldrich", family: "'Aldrich', sans-serif" },
    { name: "Russo One", family: "'Russo One', sans-serif" },
    { name: "Chakra Petch", family: "'Chakra Petch', sans-serif" },
    { name: "Black Ops One", family: "'Black Ops One', sans-serif" },
];

const artOptions = {
    images: [
        {
            name: "pink-cars",
            url: "https://w.wallhaven.cc/full/k8/wallhaven-k881zd.jpg",
            color: "#efbcd9",
        },
        {
            name: "purple-computers",
            url: "https://w.wallhaven.cc/full/7j/wallhaven-7jp81o.jpg",
            color: "#d87dd9",
        },
        {
            name: "girl-painting",
            url: "https://w.wallhaven.cc/full/9o/wallhaven-9oozpx.png",
            color: "#fe6b97",
        },
        {
            name: "astronaut",
            url: "https://w.wallhaven.cc/full/qr/wallhaven-qrrlzr.jpg",
            color: "#c9decb",
        },
        {
            name: "lagoon-town",
            url: "https://w.wallhaven.cc/full/5y/wallhaven-5ygeg7.jpg",
            color: "#b8d1da",
        },
        {
            name: "hacker",
            url: "https://w.wallhaven.cc/full/3q/wallhaven-3qqqkv.jpg",
            color: "#5aac5f",
        },
        {
            name: "hacker-2",
            url: "https://w.wallhaven.cc/full/vp/wallhaven-vpppml.jpg",
            color: "#41a4a1",
        },
        {
            name: "future-cartoon",
            url: "https://w.wallhaven.cc/full/5y/wallhaven-5yy737.jpg",
            color: "#eda654",
        },
        {
            name: "retro-computers",
            url: "https://w.wallhaven.cc/full/zp/wallhaven-zpxjjo.jpg",
            color: "#f64d3a",
        },
        {
            name: "japan-town",
            url: "https://w.wallhaven.cc/full/8g/wallhaven-8gxwwk.jpg",
            color: "#f7ce00",
        },
    ],
};

window.addEventListener("DOMContentLoaded", () => {
    // Populate art options
    artOptions.images.forEach((image) => {
        const option = document.createElement("option");
        option.value = image.name;
        option.textContent = image.name;
        artNameSelect.appendChild(option);
    });

    // Populate clock font options
    clockFontOptions.forEach((font) => {
        const option = document.createElement("option");
        option.value = font.name;
        option.textContent = font.name;
        clockFontSelect.appendChild(option);
    });

    loadThemeSettingsFromLocal();
    loadThemeSettingsFromRemote();
});

artNameSelect.addEventListener("change", () => {
    setArt(artNameSelect.value, false);
    saveThemeSettings();
});

randomArtCheckbox.addEventListener("change", () => {
    setArt(artNameSelect.value, randomArtCheckbox.checked);
    saveThemeSettings();
});

accentColorCheckbox.addEventListener("change", () => {
    updateAccentColor();
    saveThemeSettings();
});

clockFontSelect.addEventListener("change", () => {
    setClockFont(clockFontSelect.value);
    saveThemeSettings();
});

// === Settings ===
function currentSettings() {
    return {
        artName: artNameSelect.value,
        randomArt: randomArtCheckbox.checked,
        accentColorFromArt: accentColorCheckbox.checked,
        clockFont: clockFontSelect.value,
    };
}

function applySettings(settings) {
    accentColorCheckbox.checked = settings.accentColorFromArt;
    setArt(settings.artName, settings.randomArt);
    setClockFont(settings.clockFont);
}

function loadThemeSettingsFromLocal() {
    const saved = JSON.parse(localStorage.getItem(THEME_SETTINGS_KEY));
    applySettings(saved ?? { randomArt: true });
}

function saveThemeSettings() {
    const settingsJson = JSON.stringify(currentSettings());
    localStorage.setItem(THEME_SETTINGS_KEY, settingsJson);
    saveThemeSettingsToRemote(settingsJson);
}

// === Applying settings to the page ===
function setArt(artName, random) {
    const images = artOptions.images;
    // A missing or unknown name falls back to the first image
    currentArt = random
        ? images[Math.floor(Math.random() * images.length)]
        : (images.find((x) => x.name === artName) ?? images[0]);

    const img = document.createElement("img");
    img.src = currentArt.url;
    art.replaceChildren(img);

    artNameSelect.value = currentArt.name;
    randomArtCheckbox.checked = random;

    updateAccentColor();
}

function updateAccentColor() {
    const { style } = document.documentElement;
    if (accentColorCheckbox.checked) {
        style.setProperty("--color-accent", currentArt.color);
        style.setProperty(
            "--color-accent-hover",
            `color-mix(in srgb, ${currentArt.color}, black 10%)`,
        );
    } else {
        // Back to the defaults in style.css
        style.removeProperty("--color-accent");
        style.removeProperty("--color-accent-hover");
    }
}

function setClockFont(fontName) {
    // A missing or unknown name falls back to the first font
    const font =
        clockFontOptions.find((f) => f.name === fontName) ??
        clockFontOptions[0];
    clockFontSelect.value = font.name;
    clockElement.style.fontFamily = font.family;
}
