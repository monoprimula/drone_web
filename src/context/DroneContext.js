import React, { createContext, useContext, useState, useEffect } from 'react';
import { droneData } from '../data/droneData';

const DroneContext = createContext();
export const DroneProvider = ({ children }) => {
  const [drone, setDrone] = useState(droneData);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDrone(prevData => ({
        ...prevData,
        battery: {
          ...prevData.battery,
          level: Math.max(prevData.battery.level - 0.1, 0)
        },
        currentSpeed: Math.random() * 20,
        altitude: 100 + Math.random() * 10,
        connection: {
          ...prevData.connection,
          signalStrength: 60 + Math.random() * 30
        }
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const updateDroneData = (data) => {
    setDrone(prevData => ({
      ...prevData,
      ...data
    }));
  };

  const addAlert = (alert) => {
    setAlerts(prevAlerts => [alert, ...prevAlerts].slice(0, 10));
  };

  const initiateEmergencyLanding = () => {
    addAlert({
      id: Date.now().toString(),
      type: 'warning',
      message: 'Acil iniş prosedürü başlatıldı!',
      timestamp: new Date()
    });

    updateDroneData({
      status: 'emergency-landing',
      altitude: 0,
      currentSpeed: 0
    });
  };

  return (
    <DroneContext.Provider value={{ 
      drone, 
      updateDroneData, 
      initiateEmergencyLanding,
      alerts,
      addAlert
    }}>
      {children}
    </DroneContext.Provider>
  );
};

export const useDroneContext = () => {
  const context = useContext(DroneContext);
  if (!context) {
    throw new Error('useDroneContext must be used within a DroneProvider');
  }
  return context;
};