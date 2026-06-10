// Your WeatherAPI key
const API_KEY = 'bd364a0ce07a44a7841190505261006';

// Get references to HTML elements
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');
const errorMessage = document.getElementById('errorMessage');

// Elements to display weather data
const cityNameEl = document.getElementById('cityName');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');
const feelsLikeEl = document.getElementById('feelsLike');

// Function to fetch weather data
async function getWeather(city) {
    // Hide previous results and errors
    weatherResult.classList.add('hidden');
    errorMessage.classList.add('hidden');
    
    // Show loading state
    searchBtn.textContent = '⏳ Loading...';
    searchBtn.disabled = true;
    
    try {
        // Build the API URL for WeatherAPI
        const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;
        
        console.log('Fetching weather for:', city);
        
        // Fetch data from API
        const response = await fetch(url);
        
        // Check if city exists
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`"${city}" not found. Try London, Paris, Tokyo, or Mumbai.`);
        }
        
        // Convert response to JSON
        const data = await response.json();
        console.log('Weather data:', data);
        
        // Display weather data
        displayWeather(data);
        
    } catch (error) {
        console.error('Error:', error);
        errorMessage.textContent = `❌ ${error.message}`;
        errorMessage.classList.remove('hidden');
    } finally {
        // Reset button state
        searchBtn.textContent = '🔍 Search';
        searchBtn.disabled = false;
    }
}

// Function to get weather emoji
function getWeatherEmoji(conditionText) {
    const text = conditionText.toLowerCase();
    if (text.includes('sunny') || text.includes('clear')) return '☀️';
    if (text.includes('partly cloudy')) return '⛅';
    if (text.includes('cloud') || text.includes('overcast')) return '☁️';
    if (text.includes('rain') || text.includes('drizzle')) return '🌧️';
    if (text.includes('snow')) return '❄️';
    if (text.includes('thunder') || text.includes('storm')) return '⛈️';
    if (text.includes('mist') || text.includes('fog') || text.includes('haze')) return '🌫️';
    return '🌤️';
}

// Function to change background based on weather
function changeBackgroundByWeather(description) {
    const body = document.body;
    body.className = ''; // Remove existing classes
    
    const text = description.toLowerCase();
    
    if (text.includes('clear') || text.includes('sunny')) {
        body.classList.add('clear');
    } else if (text.includes('cloud') || text.includes('overcast') || text.includes('partly cloudy')) {
        body.classList.add('clouds');
    } else if (text.includes('rain') || text.includes('drizzle')) {
        body.classList.add('rain');
    } else if (text.includes('snow')) {
        body.classList.add('snow');
    } else if (text.includes('thunder') || text.includes('storm')) {
        body.classList.add('thunderstorm');
    } else {
        body.classList.add('clear');
    }
}

// Function to display weather data
function displayWeather(data) {
    // Extract data from WeatherAPI response
    const cityName = data.location.name;
    const country = data.location.country;
    const temperature = Math.round(data.current.temp_c);
    const description = data.current.condition.text;
    const humidity = data.current.humidity;
    const windSpeed = Math.round(data.current.wind_kph);
    const feelsLike = Math.round(data.current.feelslike_c);
    
    // Get emoji for weather condition
    const weatherEmoji = getWeatherEmoji(description);
    
    // Update HTML elements
    cityNameEl.textContent = `${cityName}, ${country}`;
    temperatureEl.textContent = `${weatherEmoji} ${temperature}°C`;
    descriptionEl.textContent = description;
    humidityEl.textContent = `${humidity}%`;
    windSpeedEl.textContent = `${windSpeed} km/h`;
    feelsLikeEl.textContent = `${feelsLike}°C`;
    
    // Change background based on weather
    changeBackgroundByWeather(description);
    
    // Show the weather card with animation
    weatherResult.classList.remove('hidden');
}

// Event listener for search button
searchBtn.addEventListener('click', function() {
    const city = cityInput.value.trim();
    
    if (city === '') {
        errorMessage.textContent = '❌ Please enter a city name';
        errorMessage.classList.remove('hidden');
        weatherResult.classList.add('hidden');
        return;
    }
    
    getWeather(city);
});

// Event listener for Enter key
cityInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        
        if (city === '') {
            errorMessage.textContent = '❌ Please enter a city name';
            errorMessage.classList.remove('hidden');
            weatherResult.classList.add('hidden');
            return;
        }
        
        getWeather(city);
    }
});

// Load default city on page load
window.addEventListener('DOMContentLoaded', function() {
    cityInput.value = 'London';
    getWeather('London');
});