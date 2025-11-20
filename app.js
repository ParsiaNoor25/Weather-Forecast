var checkCity = document.querySelector("#searchCity");
var btn = document.querySelector("#search");
var city = document.querySelector("#cityName");
var condition = document.querySelector("#description");
var temperature = document.querySelector("#temp");
var windSpeed = document.querySelector("#wind");
var humidity = document.querySelector("#humidity");
// var imaWeather=document.querySelector("#images");

var apiKey = "3045dd712ffe6e702e3245525ac7fa38"; 

btn.addEventListener('click', function () {
    fetch('https://api.openweathermap.org/data/2.5/weather?q=' + checkCity.value + '&appid=' + apiKey)
        .then(res => res.json())
        .then(data => {
            var nameCity = data['name'];
            var weatherCondition = data['weather'][0]['description'];
            var tempCity = data['main']['temp']; 
            var windCity = data['wind']['speed']; 
            var humidityCity = data['main']['humidity'];

            city.innerHTML = `Weather of <span>${nameCity}</span>`;
    
            temperature.innerHTML = `Temperature: <span>${tempCity} C</span>`;
            condition.innerHTML = `Sky Conditions: <span>${weatherCondition}</span>`;
            windSpeed.innerHTML = `Wind Speed: <span>${windCity} km/h</span>`;
            humidity.innerHTML = `Humidity is: <span>${humidityCity}%</span>`;
            
        //     if (data.weather[0].main == "Clouds") {
        //        imaWeather.src = 'image/cloudy.jpg';
        //    }
        //    else if (data.weather[0].main == 'Clear') {
        //        imaWeather.src = 'image/clear.jpg';
        //    }
        //    else if (data.weather[0].main == 'Rain') {
        //        imaWeather.src = 'image/rain sky.png';
        //    }
        //    else if (data.weather[0].main == 'Drizzle') {
        //        imaWeather.src = 'image/drizzle.jpg';
        //    }
        //    else if (data.weather[0].main == 'Mist') {
        //        imaWeather.src = 'image/mist.jpg';
        //    }
        //    else if (data.weather[0].main == 'haze') {
        //        imaWeather.src = 'image/haze.jpg';
        //    }
        })
        .catch(err => alert('You entered the wrong city name'));
});
