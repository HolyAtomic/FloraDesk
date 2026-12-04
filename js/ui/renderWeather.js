export function rendermeteo(weather){
    let temperature = document.getElementById("temperature")
    let vent = document.getElementById("vent")
    let precipitation = document.getElementById("precipitation")
    let advice = document.getElementById("conseil");

    temperature.textContent = weather.temperature_2m + " °C"
    vent.textContent = weather.wind_speed_10m + " km/h"
    precipitation.textContent = weather.precipitation + " mm"

    if (weather.precipitation > 0) {
        advice.textContent = "🌧️ Risque de pluie : réduisez l'arrosage extérieur.";
    } else if (weather.temperature_2m >= 30) {
        advice.textContent = "☀️ Forte chaleur : surveillez l'hydratation des plantes.";

    } else if (weather.temperature_2m <= 5) {
        advice.textContent = "❄️ Température basse : protégez les plantes sensibles.";

    } else {
        advice.textContent = "🌱 Conditions modérées : surveillez régulièrement vos plantes.";
    }
}