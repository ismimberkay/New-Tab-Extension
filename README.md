# ClearTab

[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4)](#installation)
[![Version](https://img.shields.io/badge/Version-v1.4.0-2ea44f)](#changelog)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(Vanilla%20JS)-informational)](#tech-stack--project-structure)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**A minimalist Chrome New Tab extension (Manifest V3) displaying a live clock, localized date, and current weather — built with zero external libraries.**

**Live Web Preview:** [https://ismimberkay.github.io/cleartab/](https://ismimberkay.github.io/cleartab/) — open the new tab page directly in any browser, or install it as a Chrome extension.

Skip bloated dashboard extensions. **ClearTab** opens instantaneously with responsive `clamp()` typography, day/night animated SVG weather icons, temperature-based accent colors, and resilient offline caching powered by **Open-Meteo**.

> **Quick Install:** Download [`cleartab-v1.4.0.zip`](https://github.com/ismimberkay/cleartab/releases/latest) from Releases (or [download the repository ZIP](https://github.com/ismimberkay/cleartab/archive/refs/heads/main.zip)), extract it, and load it via `chrome://extensions` → **Developer mode** → **Load unpacked**.

---

## Quick Navigation

**For Users:** [Installation](#installation) · [Features](#features) · [City Configuration](#city-configuration) · [Permissions & Privacy](#permissions--privacy)

**For Developers:** [Weather Data & Caching](#weather-data--caching) · [Temperature Color Scale](#temperature-color-scale) · [Project Structure](#tech-stack--project-structure) · [Changelog](#changelog) · [License](#license)

---

## Why ClearTab?

* **Instant & distraction-free:** Vanilla HTML, CSS, and JavaScript with zero frameworks, zero trackers, and `prefers-reduced-motion` support.
* **Smart offline resilience:** Renders cached `localStorage` weather immediately on new-tab open while refreshing from Open-Meteo in the background (and every 15 minutes while open), falling back gracefully with an offline indicator up to 12 hours and auto-expiring older entries.
* **Privacy-first:** Requires no geolocation permission, no account, and no API key — only host access to `api.open-meteo.com`.

---

## Installation

**As a Chrome extension (new tab override):**

1. Clone this repository or click **Code → Download ZIP** and extract it to a permanent folder.
2. Open `chrome://extensions/` in Google Chrome (or Edge / Brave).
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted folder.
5. Open a new tab.

**As a web page (no installation):**

Open [https://ismimberkay.github.io/cleartab/](https://ismimberkay.github.io/cleartab/) in any modern browser.

---

## Features

| Area | Capability |
| :--- | :--- |
| **Live Clock & Date** | Real-time clock with localized day-of-week and date display. |
| **Current Weather** | Temperature readout, weather condition label, day/night detection (moon icon at night), and animated SVG icons. |
| **Dynamic Accents** | Temperature-based accent colors ranging from dark blue (`< 0°C`) to dark red (`≥ 38°C`). |
| **Offline Caching** | Instant `localStorage` render on tab open, 15-minute live refresh interval, offline indicator fallback up to 12 hours, and automatic stale cache cleanup. |
| **Responsive & Accessible** | Fluid `clamp()` typography, `prefers-reduced-motion` support, and Manifest V3 compliance. |

---

## City Configuration

Default city is **Adana, Turkey**. Edit `TARGET_CITY` and `CITY_COORDS` in `script.js`:

```javascript
const TARGET_CITY = "Adana";

const CITY_COORDS = {
    "Adana": { lat: 37.0000, lon: 35.3213 },
    "Tokat": { lat: 40.3167, lon: 36.5500 }
};
```

You can add any additional city coordinates to `CITY_COORDS` and set `TARGET_CITY` to its key. After editing `script.js`, click the **Reload** icon on `chrome://extensions/` and open a new tab.

---

## Weather Data & Caching

Renders any valid cached entry immediately on tab open, queries the Open-Meteo `current` endpoint (`temperature_2m`, `weather_code`, `is_day`) on startup and every 15 minutes while the tab remains open, and stores the latest result under `weatherCache` in `localStorage`:

| Cache Age / Event | Behavior |
| :--- | :--- |
| **Tab open (`0 - 12 hours`)** | Displayed immediately from `localStorage` while a live refresh runs in the background |
| **Network error (`0 - 12 hours`)** | Kept on screen with an offline indicator (`Çevrimdışı veri · HH:MM`) |
| **Over 12 hours** | Discarded automatically (`STALE_MAX_AGE_MS = 12h`) |

---

## Temperature Color Scale

<details>
<summary><strong>View Temperature Accent Mapping</strong></summary>

| Temperature | Accent Color |
| :--- | :--- |
| `38°C` and above | Dark red |
| `32-37°C` | Red |
| `28-31°C` | Orange |
| `22-27°C` | Yellow |
| `15-21°C` | Green |
| `10-14°C` | Light blue |
| `0-9°C` | Blue |
| Below `0°C` | Dark blue |

</details>

---

## Permissions & Privacy

Only requests host access to Open-Meteo:

```json
"host_permissions": [
    "https://api.open-meteo.com/*"
]
```

* Collects no personal data and reads no browsing history.
* Requires no geolocation permission, account, or API key.
* Stores cached weather data locally in the browser only.

---

## Tech Stack & Project Structure

* **Tech Stack:** HTML5, CSS3, Vanilla JavaScript, Chrome Extensions Manifest V3, Open-Meteo API, `localStorage`

```text
cleartab/
├── index.html        # New Tab markup & styles (served as the web preview)
├── script.js         # Clock, Open-Meteo fetch, caching, and city config
├── favicon.svg       # Tab icon
├── manifest.json     # Manifest V3 definition
├── .github/workflows/deploy.yml  # GitHub Pages deployment
├── .gitattributes
├── LICENSE
└── README.md
```

### Known Limitations

* City selection is configured in `script.js` rather than in a settings UI.
* Live weather updates require an internet connection.
* Designed for desktop New Tab viewports.

---

## Changelog

<details>
<summary><strong>v1.4.0</strong></summary>

### 1.4.0
* Renamed the project to **ClearTab** and added the GitHub Pages web preview
* Fixed corrupted Turkish characters in `manifest.json`

</details>

<details>
<summary><strong>v1.3.0 & v1.2.0</strong></summary>

### 1.3.0
* Migrated Open-Meteo query to current API fields (`temperature_2m`, `weather_code`, `is_day`)
* Added day/night detection and night moon icon
* Added freezing drizzle and freezing rain WMO codes
* Added cache versioning, expiration rules, and offline indicator
* Added API response validation, request timeout, responsive sizing, and reduced-motion support

### 1.2.0
* Added date and day-of-week display

</details>

## License

MIT — see [LICENSE](LICENSE).
