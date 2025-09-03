const api_key = 'e23f00551b65efc2df2e60f4bc824adf';
const city = "Monterrey";
const lat = 25.6866; // Monterrey
const lon = -100.3161;
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${api_key}`;

//const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;

async function obtenerTemperatura() {
    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        if (datos.main && datos.main.temp) {
            document.getElementById("temp").innerHTML = 
                datos.main.temp + "°C";
        } else {
            document.getElementById("temp").innerHTML = 
                "No se pudo obtener la temperatura";
        }
    } catch (error) {
        console.error("Error al obtener la temperatura", error);
        document.getElementById("temp").innerHTML =
            "Error al obtener la temperatura";
    }
}

obtenerTemperatura();
setInterval(obtenerTemperatura, 60000);

//https://api.openweathermap.org/data/2.5/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}
