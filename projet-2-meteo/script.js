// Remplace cette clé par la tienne (Inscription gratuite sur openweathermap.org)
const apiKey = "d022eb04616b1635d14b6ba4f16b9db9"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&lang=fr&q=";

const searchInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherBox = document.getElementById("weatherBox");
const errorMsg = document.getElementById("errorMsg");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (response.status == 404) {
            errorMsg.style.display = "block";
            weatherBox.style.display = "none";
        } else {
            var data = await response.json();

            // Mise à jour du DOM avec les données
            document.getElementById("cityName").innerHTML = data.name;
            document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.getElementById("description").innerHTML = data.weather[0].description;

            weatherBox.style.display = "block";
            errorMsg.style.display = "none";
        }
    } catch (error) {
        console.error("Erreur lors de la récupération météo:", error);
    }
}

// Écouteur d'événement sur le bouton
searchBtn.addEventListener("click", () => {
    checkWeather(searchInput.value);
});

// Écouteur pour la touche "Entrée"
searchInput.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') {
        checkWeather(searchInput.value);
    }
});