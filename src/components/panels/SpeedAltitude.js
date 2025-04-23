import React from 'react';
import { useDroneContext } from '../../context/DroneContext';
import { Gauge, ArrowUp } from 'lucide-react';
import '../../styles/SpeedAltitude.css';

const SpeedAltitude = () => {
  const { drone } = useDroneContext();

  const speedPercentage = (drone.currentSpeed / drone.maxSpeed) * 360;
  const altitudePercentage = (drone.altitude / drone.maxAltitude) * 360;

  return (
    <div className="speed-altitude-container">

      <div className="gauges-container">

        <div className="gauge-card">
          <h3><Gauge color="#3b82f6" /> Hız</h3>
          <div className="gauge-wrapper">
            <div className="gauge-circle-bg"></div>
            <div className="gauge-circle" style={{background: `conic-gradient(#3b82f6 ${speedPercentage}deg, #374151 ${speedPercentage}deg)`}}></div>
            <div className="gauge-center">
              <span>{drone.currentSpeed.toFixed(1)}</span>
              <small>m/s</small>
            </div>
          </div>
          <div className="gauge-labels">
            <div><span>Min</span><b>0 m/s</b></div>
            <div><span>Maks</span><b>{drone.maxSpeed} m/s</b></div>
          </div>
        </div>

        <div className="gauge-card">
          <h3><ArrowUp color="#a855f7" /> Yükseklik</h3>
          <div className="gauge-wrapper">
            <div className="gauge-circle-bg"></div>
            <div className="gauge-circle" style={{background: `conic-gradient(#a855f7 ${altitudePercentage}deg, #374151 ${altitudePercentage}deg)`}}></div>
            <div className="gauge-center">
              <span>{drone.altitude.toFixed(0)}</span>
              <small>m</small>
            </div>
          </div>
          <div className="gauge-labels">
            <div><span>Min</span><b>0 m</b></div>
            <div><span>Maks</span><b>{drone.maxAltitude} m</b></div>
          </div>
        </div>
      </div>

      <div className="limit-card">
        <h3>Hız ve Yükseklik Limitleri</h3>

        <div className="limit-item">
          <span>Hız Limiti</span>
          <span>{drone.maxSpeed} m/s</span>
        </div>
        <div className="limit-bar-outer"><div className="limit-bar-inner speed-bar"></div></div>
        <small>Yasal sınır: 25 m/s</small>

        <div className="limit-item">
          <span>Yükseklik Limiti</span>
          <span>{drone.maxAltitude} m</span>
        </div>
        <div className="limit-bar-outer"><div className="limit-bar-inner altitude-bar"></div></div>
        <small>Yasal sınır: 500 m</small>

        <div className="safety-card">
          <h4>Güvenli Uçuş Önerileri</h4>
          <ul>
            <li>Açık havada maksimum hızın %75'ini aşmayın.</li>
            <li>Rüzgarlı havalarda hızı ve yüksekliği azaltın.</li>
            <li>İniş ve kalkışlarda 2 m/s altında dikey hız kullanın.</li>
          </ul>
        </div>

      </div>

    </div>
  );
};

export default SpeedAltitude;