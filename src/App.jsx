import React from 'react';
import { usePatientData } from './hooks/usePatientData';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PatientDetails from './components/PatientDetails';
import DiagnosisHistory from './components/DiagnosisHistory';
import DiagnosticList from './components/DiagnosticList';
import LabResults from './components/LabResults';
import './App.css';

function App() {
  const { data: patient, allPatients, loading, error } = usePatientData('Jessica Taylor');

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        Loading Patient Data...
      </div>
    );
  }

  if (error) {
    return <div className="loading-container" style={{color: 'red'}}>Error: {error}</div>;
  }

  if (!patient) return null;

  return (
    <div className="dashboard-layout">
      <Header />
      <div className="dashboard-content">
        <Sidebar patients={allPatients} activePatientName={patient.name} />
        
        <div className="main-column">
          <DiagnosisHistory history={patient.diagnosis_history} />
          <DiagnosticList diagnosticList={patient.diagnostic_list} />
        </div>
        
        <div className="right-column">
          <PatientDetails patient={patient} />
          <LabResults results={patient.lab_results} />
        </div>
      </div>
    </div>
  );
}

export default App;
