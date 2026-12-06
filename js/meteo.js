//meteo.js : affiche la météo en temps réel pour chaque destination

const CLE_API = "fa18c053d117d1b281ec09544d69c92d";

async function chargerTemperature(ville, element) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ville}&units=metric&lang=fr&appid=${CLE_API}`;
    const reponse = await fetch(url);
    const data = await reponse.json();
    element.textContent = data.main.temp + " °C";
}
