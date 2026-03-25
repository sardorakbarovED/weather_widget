let api_key = "6508c80d1115b29a5bb0e65c0009916d"
var city = "Andijan"

let form = document.forms[0]

function getWeather(elem) {
    var city = document.querySelector("#city").value
    console.log(city)
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            let city = document.querySelector(".city")
            let datetime = document.querySelector(".datetime")
            let temperature = document.querySelector(".temperature")
            let description = document.querySelector(".description")
            let humidity = document.querySelector(".humidity-value")
            let wind = document.querySelector(".wind-value")
            let feels_like = document.querySelector(".feels-like-value")

            city.innerHTML = data.name
            datetime.innerHTML = new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString()
            temperature.innerHTML = Math.round(data.main.temp) + "°"
            description.innerHTML = data.weather[0].main
            humidity.innerHTML = data.main.humidity + "%"
            wind.innerHTML = data.wind.speed + "km/h"
            feels_like.innerHTML = Math.round(data.main.feels_like) + "°C"

            let condition = data.weather[0].main.toLowerCase()
            let icon = document.querySelector(".weather-icon img")

            if (condition === "clear") {
                icon.src = "src/sun.png"
            } else if (condition === "clouds") {
                icon.src = "src/cloud.png"
            } else if (condition === "rain") {
                icon.src = "src/rainy-day.png"
            } else if (condition === "snow") {
                icon.src = "src/snow.png"
            }
        })
}