const container = document.querySelector("main.container");

// Menu elements
const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");
const remoteServerAddressInput = document.getElementById("remoteServerAddress");
const remoteServerAddressSaveButton = document.getElementById(
    "remoteServerAddressSave",
);

// hero and clock elements
const hero = document.getElementById("hero");
const clock = document.getElementById("clock");
const help = document.getElementById("help");
const topContainer = document.getElementById("topcontainer");

const REMOTE_SERVER_ADDRESS_SETTING_KEY = "remoteServerAddress";

let remoteBaseUrl = undefined;

// === Toggle Menu ===
function setMenuOpen(open) {
    sideMenu.classList.toggle("open", open);
    overlay.classList.toggle("show", open);
    menuToggle.setAttribute("aria-expanded", open);
    sideMenu.inert = !open; // keeps the closed menu out of tab order
}

menuToggle.addEventListener("click", () => {
    setMenuOpen(!sideMenu.classList.contains("open"));
});

overlay.addEventListener("click", () => setMenuOpen(false));

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
});

remoteServerAddressSaveButton.addEventListener("click", () => {
    console.log("Saving remote server address");
    saveRemoteServerAddress();
    // Pull right away, so the next change here doesn't overwrite the server
    loadThemeSettingsFromRemote();
});

/* === Load from localStorage === */
loadRemoteServerAddressFromLocal();

function showTime() {
    const date = new Date();
    const h = String(date.getHours()).padStart(2, "0");
    const m = String(date.getMinutes()).padStart(2, "0");
    const s = String(date.getSeconds()).padStart(2, "0");

    const time = `${h}:${m}:${s}`;
    clock.textContent = time;

    setTimeout(showTime, 1000);
}

showTime();

function uuidv4() {
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
        (
            +c ^
            (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))
        ).toString(16),
    );
}

function loadRemoteServerAddressFromLocal() {
    const storedAddress = localStorage.getItem(
        REMOTE_SERVER_ADDRESS_SETTING_KEY,
    );
    if (storedAddress) {
        remoteServerAddressInput.value = storedAddress;
        remoteBaseUrl = storedAddress;
    }
}

function saveRemoteServerAddress() {
    // Endpoints start with a slash, so a trailing one here would double it
    const enteredAddress = remoteServerAddressInput.value
        .trim()
        .replace(/\/+$/, "");
    remoteServerAddressInput.value = enteredAddress;
    if (enteredAddress) {
        localStorage.setItem(REMOTE_SERVER_ADDRESS_SETTING_KEY, enteredAddress);
        remoteBaseUrl = enteredAddress;
    } else {
        localStorage.removeItem(REMOTE_SERVER_ADDRESS_SETTING_KEY);
        remoteBaseUrl = undefined;
    }
}
