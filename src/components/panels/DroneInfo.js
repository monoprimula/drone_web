import React from 'react';
import { Battery, Gauge, Wifi, Clock } from 'lucide-react';
import { useDroneContext } from '../../context/DroneContext';
import '../../styles/DroneInfo.css';

const DroneInfo = () => {
  const { drone } = useDroneContext();

  return (
    <div className="drone-info-container">
      <div className="info-header">
        <div>
          <h2>{drone.name}</h2>
          <p className="drone-id">ID: {drone.id}</p>
        </div>
        <div>
          <span className={`status-label ${drone.status}`}>
            {drone.status === 'active' ? 'Aktif Uçuşta' :
             drone.status === 'idle' ? 'Beklemede' :
             drone.status === 'emergency-landing' ? 'Acil İniş' : 'Bakımda'}
          </span>
        </div>
      </div>

      <div className="info-cards">
        <div className="card battery">
          <Battery />
          <div className="card-content">
            <h4>Batarya</h4>
            <p className="card-value">{drone.battery.level.toFixed(0)}%</p>
            <p className="card-detail">{drone.battery.estimatedFlightTime} dakika kaldı</p>
            <div className="progress-bar">
              <span style={{ width: `${drone.battery.level}%` }}></span>
            </div>
          </div>
        </div>

        <div className="card speed">
          <Gauge />
          <div className="card-content">
            <h4>Hız</h4>
            <p className="card-value">{drone.currentSpeed.toFixed(1)} m/s</p>
            <p className="card-detail">Maks: {drone.maxSpeed} m/s</p>
            <div className="progress-bar">
              <span style={{ width: `${(drone.currentSpeed / drone.maxSpeed) * 100}%` }}></span>
            </div>
          </div>
        </div>

        <div className="card altitude">
          <Gauge />
          <div className="card-content">
            <h4>Yükseklik</h4>
            <p className="card-value">{drone.altitude.toFixed(0)}m</p>
            <p className="card-detail">Maks: {drone.maxAltitude}m</p>
            <div className="progress-bar">
              <span style={{ width: `${(drone.altitude / drone.maxAltitude) * 100}%` }}></span>
            </div>
          </div>
        </div>

        <div className="card connection">
          <Wifi />
          <div className="card-content">
            <h4>Bağlantı</h4>
            <p className="card-value">{drone.connection.signalStrength.toFixed(0)}%</p>
            <p className="card-detail">{drone.connection.latency}ms gecikme</p>
            <div className="progress-bar">
              <span style={{ width: `${drone.connection.signalStrength}%` }}></span>
            </div>
          </div>
        </div>
      </div>

      <div className="last-flights">
        <h3><Clock /> Son Uçuşlar</h3>
        <table>
          <thead>
            <tr>
              <th>Tarih</th>
              <th>Süre</th>
              <th>Mesafe</th>
              <th>Maks. Yükseklik</th>
              <th>Maks. Hız</th>
            </tr>
          </thead>
          <tbody>
            {drone.flightLogs.map(log => (
              <tr key={log.id}>
                <td>{log.date}</td>
                <td>{log.duration} dakika</td>
                <td>{log.distance} km</td>
                <td>{log.maxAltitude} m</td>
                <td>{log.maxSpeed} m/s</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
    </div>
  );
};

export default DroneInfo;