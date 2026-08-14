/* ================================================================
   WEATHER MODULE - Week 5 Integration (OpenWeatherMap API)
   ================================================================ */

const Week5 = {
  API_KEY: '82c03f15d0e7a6095029bcb1c5aa3967',
  BASE_URL: 'https://api.openweathermap.org/data/2.5/weather',
  
  dom: {
    cityInput: null,
    searchBtn: null,
    loader: null,
    errorSection: null,
    dashboard: null,
    cityName: null,
    weatherDescription: null,
    weatherIcon: null,
    temperature: null,
    feelsLike: null,
    humidity: null,
    pressure: null,
    windSpeed: null,
    visibility: null,
    cloudiness: null,
    sunrise: null,
    sunset: null,
    coordinates: null,
    lastUpdated: null
  },
  
  initialized: false,
  
  init: function() {
    this.cacheDom();
    if (!this.initialized) {
      this.setupEventListeners();
      this.initialized = true;
    }
  },
  
  cacheDom: function() {
    this.dom.cityInput = document.getElementById('week5-city-input');
    this.dom.searchBtn = document.getElementById('week5-search-btn');
    this.dom.loader = document.getElementById('week5-loader');
    this.dom.errorSection = document.getElementById('week5-error-section');
    this.dom.dashboard = document.getElementById('week5-dashboard');
    this.dom.cityName = document.getElementById('week5-city-name');
    this.dom.weatherDescription = document.getElementById('week5-weather-description');
    this.dom.weatherIcon = document.getElementById('week5-weather-icon');
    this.dom.temperature = document.getElementById('week5-temperature');
    this.dom.feelsLike = document.getElementById('week5-feels-like');
    this.dom.humidity = document.getElementById('week5-humidity');
    this.dom.pressure = document.getElementById('week5-pressure');
    this.dom.windSpeed = document.getElementById('week5-wind-speed');
    this.dom.visibility = document.getElementById('week5-visibility');
    this.dom.cloudiness = document.getElementById('week5-cloudiness');
    this.dom.sunrise = document.getElementById('week5-sunrise');
    this.dom.sunset = document.getElementById('week5-sunset');
    this.dom.coordinates = document.getElementById('week5-coordinates');
    this.dom.lastUpdated = document.getElementById('week5-last-updated');
  },
  
  setupEventListeners: function() {
    if (this.dom.searchBtn) {
      this.dom.searchBtn.addEventListener('click', () => {
        const city = this.dom.cityInput.value.trim();
        if (city) {
          this.fetchWeather(city);
        }
      });
    }
    
    if (this.dom.cityInput) {
      this.dom.cityInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const city = this.dom.cityInput.value.trim();
          if (city) {
            this.fetchWeather(city);
          }
        }
      });
    }
  },
  
  showLoader: function() {
    if (this.dom.loader) this.dom.loader.classList.remove('hidden');
    if (this.dom.errorSection) this.dom.errorSection.classList.add('hidden');
    if (this.dom.dashboard) this.dom.dashboard.classList.add('hidden');
  },
  
  hideLoader: function() {
    if (this.dom.loader) this.dom.loader.classList.add('hidden');
  },
  
  showError: function(message) {
    if (this.dom.errorSection) {
      this.dom.errorSection.classList.remove('hidden');
      this.dom.errorSection.textContent = `⚠️ ${message}`;
    }
    if (this.dom.dashboard) this.dom.dashboard.classList.add('hidden');
  },
  
  hideError: function() {
    if (this.dom.errorSection) this.dom.errorSection.classList.add('hidden');
  },
  
  fetchWeather: async function(city) {
    this.showLoader();
    this.hideError();
    
    try {
      const response = await fetch(
        `${this.BASE_URL}?q=${encodeURIComponent(city)}&appid=${this.API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found or API error');
      }
      
      const data = await response.json();
      this.updateUI(data);
      appState.week5.lastCity = city;
      appState.week5.weatherData = data;
      
    } catch (error) {
      this.showError(error.message || 'Unable to fetch weather data');
    } finally {
      this.hideLoader();
    }
  },
  
  updateUI: function(data) {
    if (this.dom.dashboard) this.dom.dashboard.classList.remove('hidden');
    
    if (this.dom.cityName) {
      this.dom.cityName.textContent = `${data.name}, ${data.sys.country}`;
    }
    
    if (this.dom.weatherDescription) {
      this.dom.weatherDescription.textContent = stringUtils.capitalize(data.weather[0].description);
    }
    
    if (this.dom.weatherIcon) {
      this.dom.weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      this.dom.weatherIcon.alt = data.weather[0].description;
    }
    
    if (this.dom.temperature) {
      this.dom.temperature.textContent = `${Math.round(data.main.temp)}°C`;
    }
    
    if (this.dom.feelsLike) {
      this.dom.feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    }
    
    if (this.dom.humidity) {
      this.dom.humidity.textContent = `${data.main.humidity}%`;
    }
    
    if (this.dom.windSpeed) {
      this.dom.windSpeed.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
    }
    
    if (this.dom.pressure) {
      this.dom.pressure.textContent = `${data.main.pressure} hPa`;
    }
    
    if (this.dom.visibility) {
      this.dom.visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    }
    
    if (this.dom.cloudiness) {
      this.dom.cloudiness.textContent = `${data.clouds.all}%`;
    }
    
    if (this.dom.sunrise) {
      const sunrise = new Date(data.sys.sunrise * 1000);
      this.dom.sunrise.textContent = dateUtils.formatTime(sunrise);
    }
    
    if (this.dom.sunset) {
      const sunset = new Date(data.sys.sunset * 1000);
      this.dom.sunset.textContent = dateUtils.formatTime(sunset);
    }
    
    if (this.dom.coordinates) {
      this.dom.coordinates.textContent = `${data.coord.lat.toFixed(2)}°N, ${data.coord.lon.toFixed(2)}°E`;
    }
    
    if (this.dom.lastUpdated) {
      const now = new Date();
      this.dom.lastUpdated.textContent = `Last Updated: ${dateUtils.formatTime(now)}`;
    }
    
    UIManager.showSuccessToast('Weather data loaded!');
  }
};

// Export for use in router
window.Week5 = Week5;
