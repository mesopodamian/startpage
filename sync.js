// === Sync Configuration ===
const SHOW_SUCCESS_TOASTS = false; // Set to false to disable success notifications

// === Sync Fetch Wrapper ===
/**
 * Wrapper around fetch with standardized error handling
 * @param {string} endpoint - The API endpoint (will be appended to remoteBaseUrl)
 * @param {object} options - Fetch options (method, headers, body, etc.)
 * @returns {Promise<{ok: boolean, data: any, error: string|null}>}
 */
async function syncFetch(endpoint, options = {}) {
    if (!remoteBaseUrl) {
        return { ok: false, data: null, error: "No server configured" };
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    try {
        const response = await fetch(`${remoteBaseUrl}${endpoint}`, {
            ...options,
            signal: controller.signal,
        });

        if (!response.ok) {
            return {
                ok: false,
                data: null,
                error: `Server returned ${response.status}`,
            };
        }

        const data = await response.json();
        return { ok: true, data, error: null };
    } catch (error) {
        console.error("Sync error:", error);
        if (error.name === "AbortError") {
            return { ok: false, data: null, error: "Request timed out" };
        }
        return {
            ok: false,
            data: null,
            error: error.message || "Connection failed",
        };
    } finally {
        clearTimeout(timeoutId);
    }
}

// === Theme Sync Functions ===
function loadThemeSettingsFromRemote() {
    if (!remoteBaseUrl) return;

    const settingsBefore = localStorage.getItem(THEME_SETTINGS_KEY);

    syncFetch("/theme").then((result) => {
        if (result.ok) {
            // A new server has no settings yet
            if (!result.data) return;
            // Changed here while loading: keep the newer local settings
            if (localStorage.getItem(THEME_SETTINGS_KEY) !== settingsBefore) {
                return;
            }

            const remoteSettings = JSON.stringify({
                artName: result.data.artName,
                randomArt: result.data.randomArt,
                accentColorFromArt: result.data.accentColorFromArt,
                clockFont: result.data.clockFont,
            });

            // Skip re-applying when the server state matches the local cache
            // (avoids a visible flip, e.g. artwork re-randomizing)
            if (remoteSettings !== localStorage.getItem(THEME_SETTINGS_KEY)) {
                setArt(result.data.artName, result.data.randomArt, false);
                setAccentColorSetting(result.data.accentColorFromArt);
                setClockFont(result.data.clockFont, false);
                // Cache server state so the next refresh shows it immediately
                localStorage.setItem(THEME_SETTINGS_KEY, remoteSettings);
            }

            if (SHOW_SUCCESS_TOASTS) {
                showToast("Theme synced", "success");
            }
        } else {
            showToast("Failed to load theme", "error");
        }
    });
}

function saveThemeSettingsToRemote() {
    if (!remoteBaseUrl) return;

    syncFetch("/theme", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            artName: artNameSelect.value,
            randomArt: randomArtCheckbox.checked,
            accentColorFromArt: accentColorCheckbox.checked,
            clockFont: clockFontSelect.value,
        }),
    }).then((result) => {
        if (!result.ok) {
            showToast("Failed to save theme", "error");
        }
    });
}
