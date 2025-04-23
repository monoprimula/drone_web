import React, { useState } from 'react';
import { useDroneContext } from '../../context/DroneContext';
import { Camera as CameraIcon, Play, Pause, ZoomIn, ZoomOut, RotateCw, PanelTopOpen, Camera as PhotoIcon, Layers, Trash2 } from 'lucide-react';
import '../../styles/Camera.css';

const Camera = () => {
  const { drone, updateDroneData } = useDroneContext();
  const [cameraStatus, setCameraStatus] = useState(drone.camera.status);
  const [zoomLevel, setZoomLevel] = useState(1.0);
  const [rotationDegree, setRotationDegree] = useState(0);
  const [photos, setPhotos] = useState([]);

  const toggleCamera = () => {
    const newStatus = cameraStatus === 'off' ? 'on' : cameraStatus === 'on' ? 'recording' : 'off';
    setCameraStatus(newStatus);
    updateDroneData({
      camera: { ...drone.camera, status: newStatus }
    });
  };

  const handleZoom = (direction) => {
    setZoomLevel(prev => 
      direction === 'in' 
        ? Math.min(prev + 0.1, 3.0) 
        : Math.max(prev - 0.1, 1.0)
    );
  };

  const handleRotate = () => {
    setRotationDegree((prevDegree) => (prevDegree + 90) % 360);
  };

  const takePhoto = () => {
    const newPhoto = {
      id: Date.now(),
      url: 'https://images.pexels.com/photos/417344/pexels-photo-417344.jpeg',
      date: new Date().toLocaleString()
    };

    setPhotos(prevPhotos => [newPhoto, ...prevPhotos]);
  };

  const deletePhoto = (id) => {
    setPhotos(prevPhotos => prevPhotos.filter(photo => photo.id !== id));
  };

  return (
    <div className="camera-container">
      <div className="camera-card header-card">
        <div className="camera-header">
          <h2><CameraIcon size={20} /> Kamera Kontrolü</h2>
          <button className={`btn ${cameraStatus}`} onClick={toggleCamera}>
            {cameraStatus === 'off' ? <><Play size={16} /> Başlat</>
            : cameraStatus === 'on' ? <><Pause size={16} /> Kaydet</>
            : <><Pause size={16}/> Durdur</>}
          </button>
        </div>

        <div className="camera-screen">
          {cameraStatus === 'off' ? (
            <div className="camera-off">
              <CameraIcon size={48} />
              <p>Kamera Kapalı</p>
            </div>
          ) : (
            <img 
              src="https://images.pexels.com/photos/417344/pexels-photo-417344.jpeg" 
              alt="camera-view" 
              style={{transform: `scale(${zoomLevel}) rotate(${rotationDegree}deg)`}}
            />
          )}

          {cameraStatus === 'recording' && (
            <span className="record-icon">● REC</span>
          )}

          {cameraStatus !== 'off' && (
            <span className="resolution-label">
              {drone.camera.resolution} • {zoomLevel.toFixed(1)}x
            </span>
          )}
        </div>

        {cameraStatus !== 'off' && (
          <div className="camera-controls">
            <button onClick={()=>handleZoom('in')} disabled={zoomLevel>=3}><ZoomIn size={18}/>Yakınlaştır</button>
            <button onClick={()=>handleZoom('out')} disabled={zoomLevel<=1}><ZoomOut size={18}/>Uzaklaştır</button>
            <button onClick={takePhoto}><PhotoIcon size={18}/>Fotoğraf Çek</button>
            <button onClick={handleRotate}><RotateCw size={18}/>Döndür</button>
          </div>
        )}

        <div className="camera-info-grid">
          <div className="info-card"><Layers/>Çözünürlük<span>{drone.camera.resolution}</span></div>
          <div className="info-card"><CameraIcon/>Kamera Pili<span>{drone.camera.battery}%</span></div>
          <div className="info-card"><PanelTopOpen/>Depolama<span>{drone.camera.storage.used}/{drone.camera.storage.total} GB</span></div>
        </div>
      </div>

      {/* Kamera ayarları kaldırıldı yerine fotoğraf galerisi geldi */}
      <div className="camera-card photos-card">
        <h3>Çekilen Fotoğraflar ({photos.length})</h3>

        {photos.length === 0 ? (
          <div className="no-photos">Henüz fotoğraf yok. Fotoğraf çekebilirsiniz!</div>
        ):(
          <div className="photo-gallery">
            {photos.map(photo => (
              <div className="photo-item" key={photo.id}>
                <img src={photo.url} alt={`drone ${photo.date}`} />
                <div className="photo-info">
                  <span>{photo.date}</span>
                  <button className="delete-btn" onClick={() => deletePhoto(photo.id)}><Trash2 size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Camera;