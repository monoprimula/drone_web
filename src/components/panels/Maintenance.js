import React from 'react';
import { useDroneContext } from '../../context/DroneContext';
import { PenTool as Tool, AlertTriangle, Clock, Calendar, RotateCw, Sunset, CheckCheck } from 'lucide-react';
import '../../styles/Maintenance.css';

const Maintenance = () => {
  const { drone } = useDroneContext();

  const getIssueColorClass = (severity) => {
    switch (severity) {
      case 'high': return 'issue high';
      case 'medium': return 'issue medium';
      default: return 'issue low';
    }
  };

  return(
    <div className="maintenance-page">
      <div className="panel">
        <div className="header-flex">
          <div className="left">
            <Tool size={22}/>
            <h3>Drone Arıza ve Bakım</h3>
          </div>
          <div className="next-maintenance">
            <Calendar size={16}/> Sonraki Bakım: {drone.maintenance.nextScheduled}
          </div>
        </div>

        <div className="stats">
          <div className="stat-card">
            <Clock/>Toplam Uçuş Süresi<span>{drone.maintenance.flightHours} saat</span>
          </div>
          <div className="stat-card">
            <Calendar/>Son Bakım<span>{drone.maintenance.lastCheck}</span>
          </div>
          <div className="stat-card">
            <AlertTriangle/>Aktif Sorunlar<span>{drone.maintenance.issues.length}</span>
          </div>
        </div>

        <div className="issues-section">
          <div className="issues-header">Mevcut Arızalar</div>
          {drone.maintenance.issues.length ? drone.maintenance.issues.map(issue => (
            <div className={getIssueColorClass(issue.severity)} key={issue.id}>
              <AlertTriangle size={20}/>
              <div className="issue-info">
                <strong>{issue.component}</strong>
                <span>{issue.description}</span>
                <small>📅 Rapor Tarihi: {issue.reportedDate}</small>
              </div>
            </div>
          )) : (
            <div className="no-issues">
              <RotateCw size={28}/> Aktif arıza bulunmamaktadır.
            </div>
          )}
        </div>
      </div>

      <div className="panel">
        <div className="panel-header"><Sunset size={20}/> Parça Ömürleri</div>
        {[
          {part:'Motor (Sol Ön)',life:87},{part:'Motor (Sağ Ön)',life:92},
          {part:'Motor (Sol Arka)',life:90},{part:'Motor (Sağ Arka)',life:89},
          {part:'Pervane Seti',life:76},{part:'Gimbal',life:94}
        ].map(p=>(
          <div className="lifespan-card" key={p.part}>
            <div className="lifespan-info">
              {p.part}<span>{p.life}%</span>
            </div>
            <div className={`progress-bar ${p.life < 80 ? 'yellow':'green'}`}>
              <div style={{ width: `${p.life}%` }}></div>
            </div>
          </div>
        ))}
        <div className="maintenance-notes">
          <h3>Bakım Tavsiyeleri</h3>
          <ul>
            <li>Pervanelerin %70 ömür seviyesine ulaştığında değiştirilmesi önerilir.</li>
            <li>Her 50 saatlik uçuşta bir motorların kontrolü yapılmalıdır.</li>
            <li>Yıllık bakım ve kalibrasyon için yetkili servise başvurun.</li>
          </ul>
        </div>
      </div>

      {/* ‼️ Yeni kısım: Geçmiş Bakımlar ‼️ */}
      <div className="panel">
        <div className="panel-header"><CheckCheck size={20}/> Geçmiş Bakımlar</div>
        <table className="maintenance-history-table">
          <thead>
            <tr>
              <th>Tarih</th>
              <th>Yapılan İşlem</th>
              <th>Sonuç/Rapor</th>
              <th>Teknisyen</th>
            </tr>
          </thead>
          <tbody>
            {drone.maintenance.history.map((record) => (
              <tr key={record.id}>
                <td>{record.date}</td>
                <td>{record.activity}</td>
                <td>{record.notes}</td>
                <td>{record.technician}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Maintenance;