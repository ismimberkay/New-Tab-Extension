# New Tab Extension (Clock & Weather)

A minimalist Manifest V3 Chrome New Tab extension displaying a live clock, date, and current weather for your chosen city.

Weather data is fetched from Open-Meteo and refreshed every 15 minutes. Default city is Adana, Turkey, and can be changed or extended in `script.js`.

## Features

- Live clock display
- Localized day and date display
- Current temperature readout
- Day/night detection with moon icon at night
- Weather condition label and animated SVG icon
- Temperature-based accent colors
- Last updated timestamp and offline cache indicator
- Falls back to cached weather data when offline
- Automatic cleanup of cached data older than 24 hours
- Responsive typography with `clamp()`
- `prefers-reduced-motion` support
- Zero external libraries (vanilla HTML, CSS, and JavaScript)
- Chrome Extensions Manifest V3

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript
- Chrome Extensions Manifest V3
- Open-Meteo API
- `localStorage`

## Installation

1. Clone or download this repository.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the project folder.
5. Open a new tab.

## City Configuration

Set the active city via `TARGET_CITY` in `script.js`:

```javascript
const TARGET_CITY = "Adana";
```

Coordinates are defined in `CITY_COORDS`:

```javascript
const CITY_COORDS = {
    "Adana": { lat: 37.0000, lon: 35.3213 },
    "Tokat": { lat: 40.3167, lon: 36.5500 },
    "Ankara": { lat: 39.9334, lon: 32.8597 }
};
```

After editing `script.js`, click the reload icon on `chrome://extensions/` and open a new tab.

## Weather Data & Caching

The extension queries the Open-Meteo `current` endpoint for `temperature_2m`, `weather_code`, and `is_day` every 15 minutes and stores the latest result under `weatherCache` in `localStorage`.

| Cache Age | Behavior |
| --- | --- |
| Under 15 minutes | Treated as fresh |
| 15 minutes – 24 hours | Shown with an offline indicator if fetch fails |
| Over 24 hours | Discarded automatically |

## Temperature Color Scale

| Temperature | Color |
| --- | --- |
| 38°C and above | Dark red |
| 32–37°C | Red |
| 28–31°C | Orange |
| 22–27°C | Yellow |
| 15–21°C | Green |
| 10–14°C | Light blue |
| 0–9°C | Blue |
| Below 0°C | Dark blue |

## Project Structure

```text
.
├── index.html
├── script.js
├── manifest.json
├── .gitattributes
├── LICENSE
└── README.md
```

## Permissions & Privacy

The extension only requests host access to Open-Meteo:

```json
"host_permissions": [
    "https://api.open-meteo.com/*"
]
```

- Collects no personal data and reads no browsing history.
- Requires no geolocation permission or user account.
- Stores cached weather data locally in the browser.

## Known Limitations

- City selection is configured in `script.js` rather than in the UI.
- Live weather updates require an internet connection.
- Designed for desktop New Tab viewports.

## Changelog

### 1.3.0
- Migrated Open-Meteo query to current API fields
- Added day/night detection and night moon icon
- Added freezing drizzle and freezing rain WMO codes
- Added cache versioning, expiration rules, and offline indicator
- Added API response validation, request timeout, responsive sizing, and reduced-motion support

### 1.2.0
- Added date and day-of-week display

## License

MIT — see [LICENSE](LICENSE).
