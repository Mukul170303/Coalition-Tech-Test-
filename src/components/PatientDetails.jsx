import React from 'react';
import { Calendar, Phone, ShieldCheck } from 'lucide-react';
import './PatientDetails.css';

const PatientDetails = ({ patient }) => {
  return (
    <div className="panel patient-details">
      <div className="profile-header">
        <img src={patient.profile_picture} alt={patient.name} className="profile-picture-large" />
        <h2 className="profile-name">{patient.name}</h2>
      </div>

      <div className="details-list">
        <div className="detail-item">
          <div className="icon-wrap bg-gray">
            <Calendar size={20} color="#072635" />
          </div>
          <div className="detail-info">
            <span className="detail-label">Date Of Birth</span>
            <span className="detail-value">{patient.date_of_birth}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="icon-wrap bg-gray">
            <span style={{fontWeight: 'bold', fontSize: '18px', color: '#072635'}}>♀</span>
          </div>
          <div className="detail-info">
            <span className="detail-label">Gender</span>
            <span className="detail-value">{patient.gender}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="icon-wrap bg-gray">
            <Phone size={20} color="#072635" />
          </div>
          <div className="detail-info">
            <span className="detail-label">Contact Info.</span>
            <span className="detail-value">{patient.phone_number}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="icon-wrap bg-gray">
            <Phone size={20} color="#072635" />
          </div>
          <div className="detail-info">
            <span className="detail-label">Emergency Contacts</span>
            <span className="detail-value">{patient.emergency_contact}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="icon-wrap bg-gray">
            <ShieldCheck size={20} color="#072635" />
          </div>
          <div className="detail-info">
            <span className="detail-label">Insurance Provider</span>
            <span className="detail-value">{patient.insurance_type}</span>
          </div>
        </div>
      </div>

      <button className="btn-primary">Show All Information</button>
    </div>
  );
};

export default PatientDetails;
