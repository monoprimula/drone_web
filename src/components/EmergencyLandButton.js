import React, { useState } from 'react';
import { useDroneContext } from '../context/DroneContext';
import './EmergencyLandButton.css';

const EmergencyLandButton = () => {
  const [isPressed, setIsPressed] = useState(false);
  const { initiateEmergencyLanding } = useDroneContext();

  const handleEmergencyLand = () => {
    setIsPressed(true);
    initiateEmergencyLanding();
    setTimeout(() => setIsPressed(false), 2000);
  };

  return (
    <button
      onClick={handleEmergencyLand}
      className={`emergency-land-button ${isPressed ? 'pressed' : ''}`}
      disabled={isPressed}
    >
      <span className={`indicator ${isPressed ? 'loading' : ''}`}></span>
      {isPressed ? 'İniş Başlatıldı...' : 'Acil İniş'}
    </button>
  );
};

export default EmergencyLandButton;