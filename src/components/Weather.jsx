import React, { useEffect ,useRef,useState } from "react";
import search_png from "../assets/search.png";
import sun_png from "../assets/clear.png";
import humidity_icon from "../assets/humidity.png";
import drizzle_icon from "../assets/drizzle.png";
import cloud_icon from "../assets/cloud.png";
import snow_icon from "../assets/snow.png";
import rain_icon from "../assets/rain.png";
import wind_icon from "../assets/wind.png";

const Weather = () => {

  const [WeatherData, setWeatherData] = useState(false)
  const inputref = useRef()

  const allIcons = {
    "01d" : sun_png,
    "01n" : sun_png,
    "02d" :cloud_icon,
    "02n" :cloud_icon,
    "03d" : cloud_icon,
    "03n" : cloud_icon,
    "04d" : drizzle_icon,
    "04n" : drizzle_icon,
    "09d" : rain_icon,
    "09n" : rain_icon,
    "10d" : rain_icon,
    "10n" : rain_icon,
    "13d" : snow_icon,
    "13n" : snow_icon
  }

  const search = async (city) => {

    if(city === ""){
      alert("enter city name !")
      return
    }
     try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_API_ID}`

        const response =  await fetch(url);
        const data = await response.json();
        console.log(data)
        const icon = allIcons[data.weather[0].icon]
        setWeatherData({
          humidity : data.main.humidity,
          windSpeed : data.wind.speed,
          temparature : Math.floor(data.main.temp),
          location : data.name,
          icon : icon  

        })

     }catch(err){
        setWeatherData(false)
        console.log(err);
     }
  }

  useEffect(()=>{
    search("London")
  },[])

  return (
    <div className="weather-bg">
      <div className="search-bar">
        <input ref={inputref} type="text" placeholder="Enter Location" />
        <img src={search_png} alt="" onClick={()=>search(inputref.current.value)}/>
      </div>
      <div className="weather-main">
        <img src={WeatherData.icon} alt="" className="weather-icon" />
        <p className="temparature">{WeatherData.temparature}°c</p>
        <p className="location">{WeatherData.location}</p>
        <div className="weather-data">
          <div className="col">
            <img src={humidity_icon} alt="" />
            <div>
              <p>{WeatherData.humidity}%</p>
              <span>Humidity</span>
            </div>
          </div>
          <div className="col">
            <img src={wind_icon} alt="" />
            <div>
              <p>{WeatherData.windSpeed}km/h</p>
              <span>Speed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
