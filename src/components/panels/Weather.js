import React from 'react';
import { useDroneContext } from '../../context/DroneContext';
import { Sun, Cloud, CloudDrizzle, CloudRain, CloudSnow, CloudFog, CloudLightning, Thermometer, Wind, Droplets, Gauge } from 'lucide-react';
import '../../styles/Weather.css';

const Weather = () => {
  const { drone } = useDroneContext();

  const getWeatherIcon = () => {
    switch(drone.weather.condition){
      case 'clear': return <Sun color="#facc15" size={40}/>;
      case 'cloudy': return <Cloud color="#9ca3af" size={40}/>;
      case 'partly-cloudy': return <Cloud color="#60a5fa" size={40}/>;
      case 'rainy': return <CloudRain color="#60a5fa" size={40}/>;
      case 'drizzle': return <CloudDrizzle color="#60a5fa" size={40}/>;
      case 'snow': return <CloudSnow color="#fff" size={40}/>;
      case 'foggy': return <CloudFog color="#9ca3af" size={40}/>;
      case 'thunderstorm': return <CloudLightning color="#facc15" size={40}/>;
      default: return <Sun color="#facc15" size={40}/>;
    }
  };

  const conditionText = {
    'clear': 'Açık',
    'cloudy': 'Bulutlu',
    'partly-cloudy': 'Parçalı Bulutlu',
    'rainy': 'Yağmurlu',
    'drizzle': 'Çisenti',
    'snow': 'Karlı',
    'foggy': 'Sisli',
    'thunderstorm': 'Fırtınalı'
  };

  const checkFlightCondition = () => {
    if(drone.weather.windSpeed > 8 || ['rainy','snow','thunderstorm'].includes(drone.weather.condition) || drone.weather.visibility < 5)
      return {label:'Uçuş için uygun değil',color:'#ef4444'};
    if(drone.weather.windSpeed > 5 || drone.weather.condition === 'foggy' || drone.weather.visibility < 8)
      return {label:'Uçuş için dikkatli olunmalı',color:'#facc15'};
    return {label:'Uçuş için ideal',color:'#22c55e'};
  };

  const flightCondition = checkFlightCondition();

  return(
    <div className="weather-container">
      <div className="weather-card main-card">
        <div className="weather-header">
          <div className="header-left">
            {getWeatherIcon()}
            <div>
              <h2>{conditionText[drone.weather.condition]}</h2>
              <p>Mevcut Hava Durumu</p>
            </div>
          </div>
          <div className="flight-condition" style={{backgroundColor: flightCondition.color}}>
            {flightCondition.label}
          </div>
        </div>
      </div>

      <div className="weather-grid">
        <div className="weather-card">
          <h3>Temel Hava Durumu</h3>

          <div className="weather-item"><Thermometer color="#ef4444"/> Sıcaklık <span>{drone.weather.temperature}°C</span></div>
          <div className="weather-item"><Wind color="#60a5fa"/> Rüzgar <span>{drone.weather.windSpeed} m/s {drone.weather.windDirection}</span></div>
          <div className="weather-item"><Droplets color="#60a5fa"/> Nem <span>%{drone.weather.humidity}</span></div>
          <div className="weather-item"><Gauge color="#a855f7"/> Basınç <span>{drone.weather.pressure} hPa</span></div>
        </div>

        <div className="weather-card">
          <h3>Uçuş Koşulları</h3>

          <div className="condition-bar">
            <span>Görüş Mesafesi <b>{drone.weather.visibility} km</b></span>
            <div className="bar-bg"><div className="bar-fill" style={{width:`${drone.weather.visibility*10}%`,backgroundColor:drone.weather.visibility>8?'#22c55e':drone.weather.visibility>5?'#facc15':'#ef4444'}}/></div>
            <small>Minimum gereksinim: 5 km</small>
          </div>

          <div className="condition-bar">
            <span>Rüzgar Hızı <b>{drone.weather.windSpeed} m/s</b></span>
            <div className="bar-bg"><div className="bar-fill" style={{width:`${(drone.weather.windSpeed/10)*100}%`,backgroundColor:drone.weather.windSpeed<5?'#22c55e':drone.weather.windSpeed<8?'#facc15':'#ef4444'}}/></div>
            <small>Maksimum limit: 8 m/s</small>
          </div>

          <div className="tips-card">
            <h4>Hava Durumu Tavsiyeleri</h4>
            <ul>
              <li>Yağmurlu ve karlı havalarda uçuştan kaçının.</li>
              <li>5 m/s üzeri rüzgarda maksimum yüksekliği azaltın.</li>
              <li>Sis ve düşük görüş mesafesinde görsel teması kaybetmeyin.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;