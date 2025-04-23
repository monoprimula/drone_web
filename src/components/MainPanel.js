import React from 'react';
import EmergencyLandButton from './EmergencyLandButton';
import './MainPanel.css';

const MainPanel = ({ activeMenu, sidebarOpen, children }) => {
  const getTitle = () => {
    switch (activeMenu) {
      case 'drone-info': return 'Cihazlarım';
      case 'battery': return 'Batarya';
      case 'flight-logs': return 'Uçuş Kayıtları';
      case 'speed-altitude': return 'Hız / Yükseklik';
      case 'connection': return 'Bağlantı Durumu';
      case 'weather': return 'Hava Durumu';
      case 'camera': return 'Yayın / Kamera';
      case 'flight-controls': return 'Uçuş / Görev Kontrolleri';
      case 'alerts': return 'Uyarılar';
      case 'maintenance': return 'Arızalar';
      default: return 'Drone Panel';
    }
  };

  return (
    <div className={`main-panel ${sidebarOpen ? 'open' : 'closed'}`}>
      <div className="panel-container">
        <div className="panel-header">
          <h2>{getTitle()}</h2>
          <EmergencyLandButton />
        </div>
        <div className="panel-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MainPanel;