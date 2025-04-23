import React from 'react';
import { Wifi, Clock, Map, PlugZap } from 'lucide-react';
import { useDroneContext } from '../../context/DroneContext';
import '../../styles/Connection.css';

const Connection = () => {
  const { drone } = useDroneContext();

  const getSignalStrengthColor = (strength) => {
    if (strength > 70) return '#22c55e';
    if (strength > 40) return '#facc15';
    return '#ef4444';
  };

  const signalColor = getSignalStrengthColor(drone.connection.signalStrength);
  const signalStrength = drone.connection.signalStrength;

  return (
    <div className="connection-container">

      <div className="connection-card">
        <div className="connection-header">
          <Wifi size={36} color={signalColor} />
          <div>
            <h2>{drone.connection.signalStrength > 70 ? 'Bağlı' : (drone.connection.signalStrength > 40 ? 'Zayıf Sinyal' : 'Bağlantı Yok')}</h2>
            <p>Sinyal Gücü: {signalStrength.toFixed(0)}%</p>
          </div>
        </div>

        <div className="connection-stats-grid">
          <div className="connection-stat">
            <Clock size={16} color="#3b82f6"/> 
            <span>Gecikme (Ping)</span>
            <b>{drone.connection.latency} ms</b>
          </div>

          <div className="connection-stat">
            <Map size={16} color="#22c55e"/> 
            <span>Konum</span>
            <b>{drone.location.latitude.toFixed(4)}, {drone.location.longitude.toFixed(4)}</b>
          </div>

          <div className="connection-stat">
            <PlugZap size={16} color="#a855f7"/> 
            <span>Bağlantı Tipi</span>
            <b>2.4 GHz</b>
          </div>
        </div>

        <div className="signal-strength-bar-bg">
          <div className="signal-strength-bar" style={{width:`${signalStrength}%`, backgroundColor:signalColor}}>
            <span>Sinyal Gücü</span>
          </div>
        </div>

        <p className="signal-message">
          {signalStrength > 80 ? "Mükemmel bağlantı. Tüm fonksiyonlar sorunsuz çalışacaktır."
            : signalStrength > 60 ? "İyi bağlantı. Bazı video akışı problemleri yaşanabilir."
            : signalStrength > 40 ? "Orta seviye bağlantı. Video akışında kesintiler olabilir."
            : "Zayıf bağlantı. Acil durum olmadıkça uçuş önerilmez."}
        </p>
      </div>

      <div className="connection-card">
        <h3>İletişim Kanalları</h3>
        
        <div className="channel-item"><span className="status green"></span>Ana Kontrol Kanalı <span className="freq">2.4 GHz</span></div>
        <div className="channel-item"><span className="status green"></span>Video Aktarım <span className="freq">5.8 GHz</span></div>
        <div className="channel-item"><span className="status yellow"></span>Telemetri <span className="freq">915 MHz</span></div>
        <div className="channel-item"><span className="status green"></span>GPS <span className="freq">1.5 GHz</span></div>

        <div className="suggestions-card">
          <h4>Bağlantı İyileştirme Önerileri</h4>
          <ul>
            <li>Kumanda antenlerini drone yönüne doğru konumlandırın.</li>
            <li>Elektronik cihazlardan ve metal yapılardan uzak durun.</li>
            <li>Sinyal gücü %40'ın altına düştüğünde drone'u geri çağırın.</li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default Connection;