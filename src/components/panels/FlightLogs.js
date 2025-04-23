import React, { useState } from 'react';
import { Calendar, Clock, Route, ArrowUpCircle, Zap, Search } from 'lucide-react';
import { useDroneContext } from '../../context/DroneContext';
import '../../styles/FlightLogs.css';

const FlightLogs = () => {
  const { drone } = useDroneContext();
  const [searchTerm, setSearchTerm] = useState('');

  const logs = drone.flightLogs.filter(log => log.id !== 'log-001');

  const filteredLogs = logs.filter(log => (
    log.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.date.includes(searchTerm)
  ));

  const totalDuration = logs.reduce((sum, log) => sum + log.duration, 0);
  const totalDistance = logs.reduce((sum, log) => sum + log.distance, 0);
  const avgDuration = (totalDuration / logs.length).toFixed(1);

  return (
    <div className="flight-logs-container">
      <div className="flight-logs-card">
        <div className="flight-logs-header">
          <h3>Uçuş Kayıtları</h3>
          <div className="search-box">
            <input
              type="text"
              placeholder="ID veya tarih ile ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search size={18} />
          </div>
        </div>

        <div className="flight-logs-table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Tarih</th>
                <th>Süre</th>
                <th>Mesafe</th>
                <th>Maks. Yükseklik</th>
                <th>Maks. Hız</th>
                <th>Batarya Kullanımı</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length > 0 ? (
                filteredLogs.map(log => (
                  <tr key={log.id}>
                    <td className="highlighted">{log.id}</td>
                    <td><Calendar size={14} /> {log.date}</td>
                    <td><Clock size={14} /> {log.duration} dk</td>
                    <td><Route size={14} /> {log.distance} km</td>
                    <td><ArrowUpCircle size={14} /> {log.maxAltitude} m</td>
                    <td>{log.maxSpeed} m/s</td>
                    <td><Zap size={14} /> {log.batteryUsed}%</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">Kayıt bulunamadı</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flight-logs-card">
        <h3>Uçuş İstatistikleri</h3>
        <div className="stats-grid">
          <div className="stats-card">
            <span>Toplam Uçuş</span>
            <span>{logs.length}</span>
          </div>
          <div className="stats-card">
            <span>Toplam Uçuş Süresi</span>
            <span>{totalDuration} dakika</span>
          </div>
          <div className="stats-card">
            <span>Toplam Mesafe</span>
            <span>{totalDistance.toFixed(2)} km</span>
          </div>
          <div className="stats-card">
            <span>Ortalama Uçuş Süresi</span>
            <span>{avgDuration} dakika</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default FlightLogs;