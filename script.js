document.addEventListener('DOMContentLoaded',()=>{
    const cityinput = document.getElementById('City-input');
    const getweatherbtn = document.getElementById('get-weather-button');
    const weatherinfo = document.getElementById('weather-info');
    const citynamedisplay = document.getElementById('city-name');
    const temperaturedisplay = document.getElementById('temperature');
    const discriptiondisplay = document.getElementById('description');
    const errormessage = document.getElementById('error-message');
    const API_key = "xyz";
    
    getweatherbtn.addEventListener('click', async ()=>{
        const city = cityinput.value.trim()
        if(!city) return;
        
        try{
            const weatherdata = await fetchweatherData(city)
            displayweatherData(weatherdata);
        }catch(error){
            showerror();
        }
    })
    
    async function fetchweatherData(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}`
        const response = await fetch(url);
        
        if(!response.ok){
            throw new Error('City not found');
        }
        
        return response.json();
    }

    function displayweatherData(data){
        const {name, main, weather} = data;
        citynamedisplay.textContent = name;
        temperaturedisplay.textContent = `Temperature: ${(main.temp - 273.15).toFixed(1)}°C`;
        discriptiondisplay.textContent = `Weather: ${weather[0].description}`;
        
        weatherinfo.classList.remove('hidden');
        errormessage.classList.add('hidden');
    }
    
    function showerror(){
        weatherinfo.classList.add('hidden');
        errormessage.classList.remove('hidden');
    }
});