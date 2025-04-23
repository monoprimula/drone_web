import React, { useState } from 'react';
import { useDroneContext } from '../../context/DroneContext';
import { Map, RotateCw, Navigation, Target, ArrowUp, ArrowDown, Play, Pause, CheckCircle } from 'lucide-react';
import '../../styles/FlightControls.css';

const FlightControls = () => {
  const { drone, updateDroneData } = useDroneContext();
  const [isFlying, setIsFlying] = useState(drone.status === 'active');

  const handleStartFlight = () => {
    setIsFlying(true);
    updateDroneData({ status: 'active' });
  };

  const handlePauseFlight = () => {
    setIsFlying(false);
    updateDroneData({ status: 'idle' });
  };

  return (
    <div className="flight-controls-container">
      <div className="panel">
        <div className="panel-header">
          <h3><Navigation/> Uçuş Kontrolleri</h3>
          <button className={`action-btn ${isFlying ? 'waiting' : 'start'}`} onClick={isFlying ? handlePauseFlight : handleStartFlight}>
            {isFlying ? <><Pause size={16}/> Havada Beklet</> : <><Play size={16}/> Uçuşu Başlat</>}
          </button>
        </div>

        <div className="map-area">
          <img src="https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg" alt="map"/>
          <div className="drone-location">D</div>
          <div className="map-label"><Map size={14}/>Harita Görünümü</div>
        </div>

        <div className="control-buttons">
          <button><ArrowUp/>Yükselt</button>
          <button><ArrowDown/>Alçalt</button>
          <button><RotateCw/>Döndür</button>
          <button><Target/>Hedef Seç</button>
        </div>

        <div className="status-grid">
          <div><span>Mevcut Durum</span><b>{drone.status === 'active' ? 'Uçuşta' : drone.status === 'idle' ? 'Havada Bekliyor' : drone.status === 'emergency-landing' ? 'Acil İniş Yapıyor' : 'Yerde Bekliyor'}</b></div>
          <div><span>Kalkış Noktası</span><b>{(drone.location.latitude).toFixed(4)}, {(drone.location.longitude).toFixed(4)}</b></div>
          <div><span>Görev Durumu</span><b>Görev Yok</b></div>
        </div>
      </div>

      <div className="panel mission-panel">
        <h3>Görev Kontrolü</h3>

        <div className="mission-status">
          <div><CheckCircle/> Drone Hazırlığı <span className="completed">Tamamlandı</span></div>
          <div><CheckCircle/> Batarya Kontrolü <span className="completed">Tamamlandı</span></div>
          <div><CheckCircle/> GPS Kalibrasyonu <span className="completed">Tamamlandı</span></div>
          <div>
            <CheckCircle className={drone.status === 'active' ? "icon-active" : "icon-waiting"}/>
            Uçuş İzni 
            <span className={drone.status === 'active' ? "completed" : "waiting"}>
              {drone.status === 'active' ? "Onaylandı" : "Bekliyor"}
            </span>
          </div>
        </div>

        <div className="flight-notes">
          <h4>Uçuş Notları</h4>
          <ul>
            <li>Görüş alanınızda uçurduğunuzdan emin olun.</li>
            <li>Batarya seviyesi %20'nin altına düştüğünde otomatik dönüş başlayacaktır.</li>
            <li>Uçuş sırasında iletişim kesilirse, drone otomatik olarak kalkış noktasına dönecektir.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FlightControls;