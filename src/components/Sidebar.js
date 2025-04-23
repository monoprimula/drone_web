import React from 'react';
import { 
  Bone as Drone, Battery, FileText, Gauge,
  Wifi, Cloud, Camera, Navigation, Bell, 
  AlertTriangle, Menu, X 
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const menuItems = [
    { id: 'drone-info', name: 'Cihazlarım', path:'/drone-info', icon: <Drone /> },
    { id: 'battery', name: 'Batarya', path:'/battery', icon: <Battery /> },
    { id: 'flight-logs', name: 'Uçuş Kayıtları', path:'/flight-logs', icon: <FileText /> },
    { id: 'speed-altitude', name: 'Hız / Yükseklik', path:'/speed-altitude', icon: <Gauge /> },
    { id: 'connection', name: 'Bağlantı Durumu', path:'/connection', icon: <Wifi /> },
    { id: 'weather', name: 'Hava Durumu', path:'/weather', icon: <Cloud /> },
    { id: 'camera', name: 'Yayın / Kamera', path:'/camera', icon: <Camera /> },
    { id: 'flight-controls', name: 'Uçuş / Görev Kontrolleri', path:'/flight-controls', icon: <Navigation /> },
    { id: 'alerts', name: 'Uyarılar', path:'/alerts', icon: <Bell /> },
    { id: 'maintenance', name: 'Arızalar', path:'/maintenance', icon: <AlertTriangle /> },
  ];

  return (
    <div className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <div className="sidebar-header">
        {isOpen && <h1>Drone Panel</h1>}
        <button className="toggle-btn" onClick={toggleSidebar}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map(item => (
          <li 
            key={item.id}
            className={location.pathname === item.path ? 'active' : ''}
          >
            <Link className='sidebar-link' to={item.path}>
              <span className="icon">{item.icon}</span>
              {isOpen && <span className="menu-text">{item.name}</span>}
            </Link>
          </li> 
        ))}
      </ul>
      {isOpen && (
        <div className="sidebar-footer">
          Drone Kontrol Sistemi v1.0
        </div>
      )}
    </div>
  );
};

export default Sidebar;