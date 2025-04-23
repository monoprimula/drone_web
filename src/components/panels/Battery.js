import React from 'react';
import { Battery as BatteryIcon, Thermometer, Activity, AlertCircle } from 'lucide-react';
import { useDroneContext } from '../../context/DroneContext';
import '../../styles/Battery.css';

const Battery = () => {
  const { drone } = useDroneContext();

  const getBatteryColor = (level) => {
    if (level > 60) return '#22c55e';       
    else if (level <= 60 && level > 35) return '#facc15'; 
    else return '#ef4444';                  
  };

  const batteryColor = getBatteryColor(drone.battery.level);

  return (
    <div className="battery-container">
      <div className="card battery-main-card">
        <div className="battery-header">
          <BatteryIcon color={batteryColor} size={40} />
          <div>
            <h2>{drone.battery.level.toFixed(0)}%</h2>
            <p>Kalan Şarj</p>
          </div>
        </div>

        <div className="battery-progress">
          <div
            className="battery-progress-bar"
            style={{ width: `${drone.battery.level}%`, backgroundColor: batteryColor }}
          ></div>
        </div>

        <div className="battery-stats-grid">
          <div className="battery-stat-card">
            <span><Activity size={16} color="#60a5fa" /> Sağlık Durumu</span>
            <strong>{drone.battery.health}%</strong>
          </div>

          <div className="battery-stat-card">
            <span><Thermometer size={16} color="#fb923c" /> Sıcaklık</span>
            <strong>{drone.battery.temperature}°C</strong>
          </div>

          <div className="battery-stat-card">
            <span><AlertCircle size={16} color="#a855f7" /> Şarj Döngüleri</span>
            <strong>{drone.battery.cycles}</strong>
          </div>
        </div>

        <div className="remaining-flight-time">
          <span><BatteryIcon size={20} color="#60a5fa" /> Kalan Uçuş Süresi</span>
          <strong>{drone.battery.estimatedFlightTime} dakika</strong>
        </div>
      </div>

      <div className="card battery-tips-card">
        <h3>Batarya Kullanım Önerileri</h3>
        <ul>
          <li>Batarya sağlığını korumak için %20'nin altına düşürmemeye çalışın.</li>
          <li>Uzun süreli saklama için %50 şarj seviyesinde tutun.</li>
          <li>Batarya sıcaklığı 35°C'nin üzerine çıktığında uçuşu sonlandırın.</li>
          <li>Her 50 şarj döngüsünde bir batarya kalibrasyon işlemi gerçekleştirin.</li>
        </ul>
      </div>
    </div>
  );
};

export default Battery;