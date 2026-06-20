import React from 'react';
import { Search, MoreHorizontal } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ patients, activePatientName }) => {
  return (
    <aside className="panel sidebar">
      <div className="sidebar-header">
        <h2 className="panel-header" style={{marginBottom: 0}}>Patients</h2>
        <Search size={20} className="search-icon" />
      </div>
      
      <div className="patient-list">
        {patients.map((patient, index) => {
          const isActive = patient.name === activePatientName;
          return (
            <div key={index} className={`patient-item ${isActive ? 'active' : ''}`}>
              <img src={patient.profile_picture} alt={patient.name} className="patient-avatar" />
              <div className="patient-info-list">
                <span className="patient-name-list">{patient.name}</span>
                <span className="patient-demo-list">{patient.gender}, {patient.age}</span>
              </div>
              <MoreHorizontal size={20} className="more-icon" />
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
