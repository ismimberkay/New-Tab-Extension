(() => {
    "use strict";

    /* ---------------------------------------------
       AYARLAR
       Şehri değiştirmek için sadece bu satırı düzenle.
    --------------------------------------------- */
    const TARGET_CITY = "Adana";

    const CITY_COORDS = {
        "Adana": { lat: 37.0000, lon: 35.3213 },
        "Tokat": { lat: 40.3167, lon: 36.5500 }
    };

    const REFRESH_INTERVAL_MS = 15 * 60 * 1000; // 15 dakikada bir yenile
    const FRESH_MAX_AGE_MS = 60 * 60 * 1000;    // 1 saate kadar güncel sayılır
    const STALE_MAX_AGE_MS = 12 * 60 * 60 * 1000; // 12 saatten eski veri gösterilmez
    const REQUEST_TIMEOUT_MS = 10 * 1000;
    const CACHE_KEY = "weatherCache";
    const CACHE_VERSION = 2;

    const dateEl = document.getElementById("date");
    const dayEl = document.getElementById("day");
    const clockEl = document.getElementById("clock");
    const weatherTextEl = document.getElementById("weather-text");
    const weatherIconEl = document.getElementById("weather-icon");
    const weatherBoxEl = document.getElementById("weather-box");
    const weatherMetaEl = document.getElementById("weather-meta");

    /* ---------------------------------------------
       SİMGELER
    --------------------------------------------- */
    const icons = {
        clear: `<svg viewBox="0 0 24 24" class="anim-spin"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
        moon: `<svg viewBox="0 0 24 24" class="anim-float-slow"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path></svg>`,
        cloudy: `<svg viewBox="0 0 24 24" class="anim-float"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
        moonCloudy: `<svg viewBox="0 0 24 24"><path d="M14.5 3.5a5.5 5.5 0 0 0 6 7.4" class="anim-float-slow"></path><path d="M18 14h-1.26A8 8 0 1 0 9 22h9a4 4 0 0 0 0-8z" class="anim-float"></path></svg>`,
        fog: `<svg viewBox="0 0 24 24"><path d="M17 8h-1.1A6.5 6.5 0 1 0 8.5 16H17a4 4 0 0 0 0-8z" class="anim-float"></path><line x1="3" y1="19" x2="15" y2="19" class="anim-float"></line><line x1="7" y1="22" x2="19" y2="22" class="anim-float"></line></svg>`,
        rain: `<svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" class="anim-float"></path><line x1="8" y1="19" x2="8" y2="21" class="anim-rain"></line><line x1="12" y1="19" x2="12" y2="21" class="anim-rain-delay"></line><line x1="16" y1="19" x2="16" y2="21" class="anim-rain"></line></svg>`,
        sleet: `<svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" class="anim-float"></path><line x1="8" y1="19" x2="8" y2="21" class="anim-rain"></line><circle cx="13" cy="21" r="1" class="anim-rain-delay"></circle><line x1="17" y1="19" x2="17" y2="21" class="anim-rain"></line></svg>`,
        snow: `<svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" class="anim-float"></path><circle cx="9" cy="21" r="1" class="anim-rain"></circle><circle cx="15" cy="21" r="1" class="anim-rain-delay"></circle></svg>`,
        storm: `<svg viewBox="0 0 24 24">
                  <polyline points="10 2 6 11 12 13 8 22" class="anim-flash"></polyline>
                  <polyline points="17 4 14 12 18 13 15 20" style="animation: flash 3.5s infinite 0.7s; opacity: 0;"></polyline>
                </svg>`
    };

    /* ---------------------------------------------
       SAAT, TARİH VE GÜN
    --------------------------------------------- */
    function updateClock() {
        const now = new Date();

        clockEl.textContent = now.toLocaleTimeString("tr-TR", { hour12: false });

        const day = String(now.getDate()).padStart(2, "0");
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const year = now.getFullYear();
        dateEl.textContent = `${day}.${month}.${year}`;

        dayEl.textContent = now.toLocaleDateString("tr-TR", { weekday: "long" });
    }

    function formatTime(timestamp) {
        return new Date(timestamp).toLocaleTimeString("tr-TR", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });
    }

    /* ---------------------------------------------
       SICAKLIK RENKLERİ
    --------------------------------------------- */
    function getTempColor(temp) {
        if (temp >= 38) return "#8B0000";
        if (temp >= 32) return "#E74C3C";
        if (temp >= 28) return "#E67E22";
        if (temp >= 22) return "#F1C40F";
        if (temp >= 15) return "#2ECC71";
        if (temp >= 10) return "#5DADE2";
        if (temp >= 0) return "#3498DB";
        return "#2C3EED";
    }

    /* ---------------------------------------------
       HAVA DURUMU KODU ÇÖZÜMLEME (WMO)
    --------------------------------------------- */
    function getWeatherInfo(code, isDay) {
        if (code === 0) {
            return isDay
                ? { desc: "Güneşli / Açık", icon: icons.clear }
                : { desc: "Açık", icon: icons.moon };
        }
        if (code === 1 || code === 2) {
            return {
                desc: "Az Bulutlu",
                icon: isDay ? icons.cloudy : icons.moonCloudy
            };
        }
        if (code === 3) {
            return { desc: "Çok Bulutlu", icon: icons.cloudy };
        }
        if (code === 45 || code === 48) {
            return { desc: "Puslu ve Sisli", icon: icons.fog };
        }
        if (code >= 51 && code <= 55) {
            return { desc: "Hafif Çisenti", icon: icons.rain };
        }
        if (code === 56 || code === 57) {
            return { desc: "Donan Çisenti", icon: icons.sleet };
        }
        if (code >= 61 && code <= 65) {
            return { desc: "Sağanak Yağışlı", icon: icons.rain };
        }
        if (code === 66 || code === 67) {
            return { desc: "Donan Yağmur", icon: icons.sleet };
        }
        if (code >= 71 && code <= 77) {
            return { desc: "Kar Yağışlı", icon: icons.snow };
        }
        if (code >= 80 && code <= 82) {
            return { desc: "Kuvvetli Sağanak Yağışlı", icon: icons.rain };
        }
        if (code === 85 || code === 86) {
            return { desc: "Yoğun Kar Yağışlı", icon: icons.snow };
        }
        if (code === 95) {
            return { desc: "Gök Gürültülü Fırtına", icon: icons.storm };
        }
        if (code === 96 || code === 99) {
            return { desc: "Dolulu Gök Gürültülü Fırtına", icon: icons.storm };
        }
        return {
            desc: "Bilinmeyen hava durumu",
            icon: isDay ? icons.cloudy : icons.moonCloudy
        };
    }

    /* ---------------------------------------------
       EKRANA YAZDIRMA
    --------------------------------------------- */
    function applyWeatherUI(data, options) {
        const info = getWeatherInfo(data.code, data.isDay);

        weatherTextEl.textContent = `${data.temp}°C - ${info.desc}`;
        weatherIconEl.innerHTML = info.icon;
        weatherBoxEl.style.color = getTempColor(data.temp);

        const time = formatTime(data.ts);
        weatherMetaEl.textContent = options && options.offline
            ? `Çevrimdışı veri · ${time}`
            : `Son güncelleme: ${time}`;
    }

    function showMessage(message) {
        weatherTextEl.textContent = message;
        weatherIconEl.innerHTML = "";
        weatherBoxEl.style.color = "#f4f7f6";
        weatherMetaEl.textContent = "";
    }

    /* ---------------------------------------------
       ÖNBELLEK
    --------------------------------------------- */
    function readCache() {
        let raw;
        try {
            raw = localStorage.getItem(CACHE_KEY);
        } catch (error) {
            return null;
        }
        if (!raw) return null;

        let data;
        try {
            data = JSON.parse(raw);
        } catch (error) {
            clearCache();
            return null;
        }

        const isValid =
            data &&
            data.version === CACHE_VERSION &&
            data.city === TARGET_CITY &&
            Number.isFinite(data.temp) &&
            Number.isFinite(data.code) &&
            Number.isFinite(data.ts);

        if (!isValid) {
            clearCache();
            return null;
        }

        const age = Date.now() - data.ts;
        if (age < 0 || age > STALE_MAX_AGE_MS) {
            clearCache();
            return null;
        }

        data.isStale = age > FRESH_MAX_AGE_MS;
        return data;
    }

    function writeCache(data) {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                version: CACHE_VERSION,
                city: TARGET_CITY,
                temp: data.temp,
                code: data.code,
                isDay: data.isDay,
                ts: data.ts
            }));
        } catch (error) {
            /* Depolama kullanılamıyorsa sessizce devam et */
        }
    }

    function clearCache() {
        try {
            localStorage.removeItem(CACHE_KEY);
        } catch (error) {
            /* Yoksayılır */
        }
    }

    function loadCachedWeather() {
        const cached = readCache();
        if (!cached) return false;

        applyWeatherUI(cached, { offline: true });
        return true;
    }

    /* ---------------------------------------------
       API İSTEĞİ
    --------------------------------------------- */
    async function fetchWeather() {
        const coords = CITY_COORDS[TARGET_CITY];

        const url =
            "https://api.open-meteo.com/v1/forecast" +
            `?latitude=${coords.lat}&longitude=${coords.lon}` +
            "&current=temperature_2m,weather_code,is_day" +
            "&timezone=auto";

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        try {
            const response = await fetch(url, {
                signal: controller.signal,
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error(`API yanıt kodu: ${response.status}`);
            }

            const payload = await response.json();
            const current = payload && payload.current;

            if (!current) {
                throw new Error("Beklenen veri alanı bulunamadı");
            }

            const rawTemp = Number(current.temperature_2m);
            const rawCode = Number(current.weather_code);

            if (!Number.isFinite(rawTemp) || !Number.isFinite(rawCode)) {
                throw new Error("Geçersiz hava durumu verisi");
            }

            const data = {
                temp: Math.round(rawTemp),
                code: rawCode,
                isDay: current.is_day === undefined ? true : current.is_day === 1,
                ts: Date.now()
            };

            applyWeatherUI(data, { offline: false });
            writeCache(data);

        } catch (error) {
            const cached = readCache();
            if (cached) {
                applyWeatherUI(cached, { offline: true });
            } else {
                showMessage("Meteorolojik veri alınamadı");
            }
        } finally {
            clearTimeout(timeoutId);
        }
    }

    /* ---------------------------------------------
       BAŞLANGIÇ
    --------------------------------------------- */
    function init() {
        updateClock();
        setInterval(updateClock, 1000);

        if (!CITY_COORDS[TARGET_CITY]) {
            showMessage(`Tanımsız şehir: ${TARGET_CITY}`);
            return;
        }

        loadCachedWeather();
        fetchWeather();
        setInterval(fetchWeather, REFRESH_INTERVAL_MS);
    }

    init();
})();