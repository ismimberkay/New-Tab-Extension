(() => {
    "use strict";

    const TARGET_CITY = "Adana";

    const dateEl = document.getElementById("date"); // YENİ
    const dayEl = document.getElementById("day");   // YENİ
    const clockEl = document.getElementById("clock");
    const weatherTextEl = document.getElementById("weather-text");
    const weatherIconEl = document.getElementById("weather-icon");
    const weatherBoxEl = document.getElementById("weather-box");

    const cityCoords = {
        "Adana": { lat: 37.0000, lon: 35.3213 },
        "Tokat": { lat: 40.3167, lon: 36.5500 }
    };

    const icons = {
        clear: `<svg viewBox="0 0 24 24" class="anim-spin"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
        cloudy: `<svg viewBox="0 0 24 24" class="anim-float"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
        rain: `<svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" class="anim-float"></path><line x1="8" y1="19" x2="8" y2="21" class="anim-rain"></line><line x1="12" y1="19" x2="12" y2="21" class="anim-rain-delay"></line><line x1="16" y1="19" x2="16" y2="21" class="anim-rain"></line></svg>`,
        snow: `<svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" class="anim-float"></path><circle cx="9" cy="21" r="1" class="anim-rain"></circle><circle cx="15" cy="21" r="1" class="anim-rain-delay"></circle></svg>`,
        storm: `<svg viewBox="0 0 24 24">
                  <polyline points="10 2 6 11 12 13 8 22" class="anim-flash"></polyline>
                  <polyline points="17 4 14 12 18 13 15 20" style="animation: flash 3.5s infinite 0.7s; opacity: 0;"></polyline>
                </svg>`
    };

    function updateClock() {
        const now = new Date();
        
        // 1. Saat Güncellemesi
        clockEl.textContent = now.toLocaleTimeString("tr-TR", { hour12: false });
        
        // 2. Tarih Güncellemesi (Örn: 19.03.2026)
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        dateEl.textContent = `${day}.${month}.${year}`;
        
        // 3. Gün Güncellemesi (Örn: Perşembe)
        let dayName = now.toLocaleDateString("tr-TR", { weekday: 'long' });
        dayEl.textContent = dayName;
    }

    function getTempColor(temp) {
        if (temp >= 38) return "#8B0000"; 
        if (temp >= 32) return "#E74C3C"; 
        if (temp >= 28) return "#E67E22"; 
        if (temp >= 22) return "#F1C40F"; 
        if (temp >= 15) return "#2ECC71"; 
        if (temp >= 10) return "#5DADE2"; 
        if (temp >= 0)  return "#3498DB"; 
        return "#2C3EED";                 
    }

    function applyWeatherUI(temp, code) {
        let weatherDesc = "Bilinmeyen Hadise";
        let svgIcon = icons.clear;

        if (code === 0) {
            weatherDesc = "Güneşli / Açık";
            svgIcon = icons.clear;
        } else if (code === 1 || code === 2) {
            weatherDesc = "Az Bulutlu";
            svgIcon = icons.cloudy;
        } else if (code === 3) {
            weatherDesc = "Çok Bulutlu";
            svgIcon = icons.cloudy;
        } else if (code === 45 || code === 48) {
            weatherDesc = "Puslu ve Sisli";
            svgIcon = icons.cloudy;
        } else if (code >= 51 && code <= 55) {
            weatherDesc = "Hafif Çisenti";
            svgIcon = icons.rain;
        } else if (code >= 61 && code <= 65) {
            weatherDesc = "Sağanak Yağışlı";
            svgIcon = icons.rain;
        } else if (code >= 71 && code <= 77) {
            weatherDesc = "Kar Yağışlı";
            svgIcon = icons.snow;
        } else if (code >= 80 && code <= 82) {
            weatherDesc = "Kuvvetli Sağanak Yağışlı";
            svgIcon = icons.rain;
        } else if (code === 85 || code === 86) {
            weatherDesc = "Yoğun Kar Yağışlı";
            svgIcon = icons.snow;
        } else if (code >= 95 && code <= 99) {
            weatherDesc = "Gök Gürültülü Fırtına";
            svgIcon = icons.storm;
        }

        const tempColor = getTempColor(temp);

        weatherTextEl.textContent = `${temp}°C - ${weatherDesc}`;
        weatherIconEl.innerHTML = svgIcon;
        weatherBoxEl.style.color = tempColor;
    }

    function loadCachedWeather() {
        const cached = localStorage.getItem("weatherCache");
        if (cached) {
            try {
                const data = JSON.parse(cached);
                applyWeatherUI(data.temp, data.code);
                return true;
            } catch (e) {
                return false;
            }
        }
        return false;
    }

    async function fetchWeather() {
        try {
            const { lat, lon } = cityCoords[TARGET_CITY];
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
            
            if (!response.ok) throw new Error("API erişim reddi");

            const data = await response.json();
            const temp = Math.round(data.current_weather.temperature);
            const code = data.current_weather.weathercode;
            
            applyWeatherUI(temp, code);
            localStorage.setItem("weatherCache", JSON.stringify({ temp, code }));
            
        } catch (error) {
            if (!localStorage.getItem("weatherCache")) {
                weatherTextEl.textContent = "Meteorolojik Veri Alınamadı";
                weatherIconEl.innerHTML = "";
                weatherBoxEl.style.color = "#f4f7f6";
            }
        }
    }

    updateClock();
    setInterval(updateClock, 1000);
    
    loadCachedWeather();
    fetchWeather();
    setInterval(fetchWeather, 15 * 60 * 1000);
})();