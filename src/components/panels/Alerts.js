import React, { useState, useEffect } from 'react';
import { useDroneContext } from '../../context/DroneContext';
import { Bell, AlertTriangle, Info, X } from 'lucide-react';
import '../../styles/Alerts.css';

const Alerts = () => {
  const { alerts, addAlert } = useDroneContext();
  const [filter, setFilter] = useState('all');
  const [filteredAlerts, setFilteredAlerts] = useState([]);

  useEffect(() => {
    if(alerts.length === 0){
      addAlert({id:'1',type:'warning',message:'Batarya seviyesi %30\'un altına düştü',timestamp:new Date(Date.now() - 7 * 60000)});
      addAlert({id:'2',type:'info',message:'GPS sinyali güçlü',timestamp:new Date(Date.now() - 12 * 60000)});
      addAlert({id:'3',type:'error',message:'Bağlantı kalitesi düşük',timestamp:new Date(Date.now() - 17 * 60000)});
    }
  }, []);

  useEffect(() => {
    setFilteredAlerts(alerts.filter(a => filter === 'all' || a.type === filter));
  }, [alerts, filter]);

  const formatTimestamp = date => {
    const mins = Math.round((Date.now()-date.getTime())/60000);
    return mins<1?'Az önce': mins<60?`${mins} dakika önce`: mins<1440?`${Math.floor(mins/60)} saat önce`:`${Math.floor(mins/1440)} gün önce`;
  };

  const alertClasses = type => ({
    info: 'info', warning: 'warning', error: 'error'
  }[type] || 'info');

  const iconForType = type => ({
    info: <Info/>, warning: <AlertTriangle/>, error: <AlertTriangle/>
  }[type] || <Info/>);

  return (
    <div className="alerts-container">
      <div className="alerts-card">
        <header>
          <h3><Bell/> Bildirimler ve Uyarılar</h3>
          <div className="filters">
            {['all','info','warning','error'].map(type=>(
              <button key={type} className={filter===type?'active':''} onClick={()=>setFilter(type)}>
                {type==='all'?'Tümü':type==='info'?'Bilgi':type==='warning'?'Uyarı':'Hata'}
              </button>
            ))}
          </div>
        </header>
        
        {filteredAlerts.length ? (
          filteredAlerts.map(alert=>(
            <div key={alert.id} className={`alert ${alertClasses(alert.type)}`}>
              <span className="icon">{iconForType(alert.type)}</span>
              <div className="content">
                <p>{alert.message}</p>
                <small>{formatTimestamp(alert.timestamp)}</small>
              </div>
              <button className="close-btn"><X size={16}/></button>
            </div>
          ))
        ) : (
          <div className="no-alerts-msg">
            <Bell size={40}/>
            Seçilen filtre için bildirim bulunmamaktadır.
          </div>
        )}
      </div>
      
      <div className="alerts-card settings">
        <h3>Bildirim Ayarları</h3>
        {[
          'Sistem bildirimleri',
          'Batarya uyarıları',
          'Bağlantı uyarıları',
          'Sesli uyarılar',
          'Bakım hatırlatıcıları'
        ].map(label=>(
          <div key={label} className="toggle-item">
            <span>{label}</span>
            <label className="switch">
              <input type="checkbox" defaultChecked/>
              <span className="slider"></span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alerts;