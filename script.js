async function getWeather() {
    let city = document.getElementById("city").value;
    let result = document.getElementById("result");
    let apikey = "df214dc5a4ef5919a63bd5d5294815b6"; 
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

    // Start with low opacity for a fade-in effect
    result.style.opacity = "0";

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod === 200) {
            let temp = Math.round(data.main.temp); // Cleaner number
            let description = data.weather[0].description;
            let icon = data.weather[0].icon;

            result.innerHTML = `
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icon">
                <h1 style="margin:0;">${temp}°C</h1>
                <p style="text-transform: capitalize; margin:5px 0;">${description}</p>
                <small>${data.name}, ${data.sys.country}</small>
            `;
            // Fade the result back in
            result.style.opacity = "1";
        } 
        else {
            result.innerHTML = "❌ City not found";
            result.style.opacity = "1";
        }
    } catch (error) {
        console.log(error);
        result.innerHTML = "⚠️ Connection error";
        result.style.opacity = "1";
    }
}
document.getElementById("city").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});