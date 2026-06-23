let status = document.querySelector('.status');
let btn =document.querySelector('.btn');
let input =document.querySelector('.input-box');
let weatherIcon =document.querySelector('.weather-details .weather-app .the-weather .icon')
let temp =document.querySelector('.weather-details .weather-app .the-weather .temp')
let theCity =document.querySelector('.weather-details .weather-app .the-weather .city')
let humidityDeg =document.querySelector('.weather-details .weather-app .other-details .col .text .num')
let windSpeed =document.querySelector('.weather-details .weather-app .other-details .col .text .num2')


function capitalizeCity(str){
    return str
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ");
}

function setWeatherIcon(code){
    if (code < 3) return './images/clear.png';
    if (code === 3) return './images/clouds.png';
    if (code <= 48) return './images/mist.png';
    if (code <= 67) return './images/drizzle.png';
    if (code <= 77) return './images/snow.png';
    return 'https://img.icons8.com/fluency/96/storm.png';
}

async function weathersSearch(city){
    status.innerHTML = "Loading weather...";
    try{
        const  response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const data =await response.json();
    console.log(data.results);
    if (!data.results || data.results.length === 0) {
    theCity.innerHTML ="City not found";
    status.innerHTML = "";
    return;
    }
    const lat = data.results[0].latitude;
    const lon = data.results[0].longitude;  
    console.log(lat,lon);
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relative_humidity_2m`);
    const weatherData =await weatherResponse.json();
    status.innerHTML = "";
    const timeIndex =0;
    const humidity = weatherData.hourly.relative_humidity_2m[timeIndex];
    humidityDeg.innerHTML = humidity + ' %'
    console.log(weatherData.current_weather.weathercode);
    temp.innerHTML = Math.round(weatherData.current_weather.temperature) + ' °C';
    theCity.innerHTML = capitalizeCity(city);
    windSpeed.innerHTML = weatherData.current_weather.windspeed + ' km/h';
    weatherIcon.src=setWeatherIcon(weatherData.current_weather.weathercode)
    } catch(error){
        console.error(error)
    }
}

    btn.addEventListener('click',()=>{
        if(input.value==='') return
        weathersSearch(input.value);
        
    })








