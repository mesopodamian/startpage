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
async function loadThemeSettingsFromRemote() {
    if (!remoteBaseUrl) return;

    const localJson = localStorage.getItem(THEME_SETTINGS_KEY);
    const { ok, data: remote } = await syncFetch("/theme");

    if (!ok) {
        showToast("Failed to load theme");
        return;
    }
    // A new server has no settings yet
    if (!remote) return;
    // Changed here while loading: keep the newer local settings
    if (localStorage.getItem(THEME_SETTINGS_KEY) !== localJson) return;

    // Skip re-applying when the server state matches the local cache
    // (avoids a visible flip, e.g. artwork re-randomizing)
    const local = JSON.parse(localJson) ?? {};
    if (Object.keys(remote).every((key) => remote[key] === local[key])) return;

    applySettings(remote);
    // Cache server state so the next refresh shows it immediately
    localStorage.setItem(THEME_SETTINGS_KEY, JSON.stringify(remote));
}

async function saveThemeSettingsToRemote(settingsJson) {
    if (!remoteBaseUrl) return;

    const { ok } = await syncFetch("/theme", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: settingsJson,
    });
    if (!ok) showToast("Failed to save theme");
}
