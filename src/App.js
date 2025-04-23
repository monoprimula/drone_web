import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MainPanel from './components/MainPanel';

// Sayfalar
import Home from './pages/Home';
import Admin from './pages/Admin';
import Alerts from './components/panels/Alerts';
import Battery from './components/panels/Battery';
import Camera from './components/panels/Camera';
import Connection from './components/panels/Connection';
import DroneInfo from './components/panels/DroneInfo';
import FlightControls from './components/panels/FlightControls';
import FlightLogs from './components/panels/FlightLogs';
import Maintenance from './components/panels/Maintenance';
import SpeedAltitude from './components/panels/SpeedAltitude';
import Weather from './components/panels/Weather';

import './App.css';
import { DroneProvider } from './context/DroneContext';

const AppContent = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const nonSidebarRoutes = ["/", "/admin"];
  const isSidebarRoute = !nonSidebarRoutes.includes(location.pathname);
  const activeMenu = location.pathname.replace("/", "");

  return (
    <div className="app-container">
      {isSidebarRoute && (
        <Sidebar
          activeMenu={activeMenu}
          isOpen={sidebarOpen}
          toggleSidebar={() => setSidebarOpen(prev => !prev)}
        />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />

        {/* Paneller bu şekilde çağrılır. */}
        <Route path="/alerts" element={<MainPanel activeMenu="alerts" sidebarOpen={sidebarOpen}><Alerts/></MainPanel>} />
        <Route path="/battery" element={<MainPanel activeMenu="battery" sidebarOpen={sidebarOpen}><Battery/></MainPanel>} />
        <Route path="/camera" element={<MainPanel activeMenu="camera" sidebarOpen={sidebarOpen}><Camera/></MainPanel>} />
        <Route path="/connection" element={<MainPanel activeMenu="connection" sidebarOpen={sidebarOpen}><Connection/></MainPanel>} />
        <Route path="/drone-info" element={<MainPanel activeMenu="drone-info" sidebarOpen={sidebarOpen}><DroneInfo/></MainPanel>} />
        <Route path="/flight-controls" element={<MainPanel activeMenu="flight-controls" sidebarOpen={sidebarOpen}><FlightControls/></MainPanel>} />
        <Route path="/flight-logs" element={<MainPanel activeMenu="flight-logs" sidebarOpen={sidebarOpen}><FlightLogs/></MainPanel>} />
        <Route path="/maintenance" element={<MainPanel activeMenu="maintenance" sidebarOpen={sidebarOpen}><Maintenance/></MainPanel>} />
        <Route path="/speed-altitude" element={<MainPanel activeMenu="speed-altitude" sidebarOpen={sidebarOpen}><SpeedAltitude/></MainPanel>} />
        <Route path="/weather" element={<MainPanel activeMenu="weather" sidebarOpen={sidebarOpen}><Weather/></MainPanel>} />
      </Routes>
    </div>
  )
}

const App = () => (
  <DroneProvider>
    <Router>
      <AppContent />
    </Router>
  </DroneProvider>
);

export default App;