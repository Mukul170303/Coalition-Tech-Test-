import React from 'react';
import './DiagnosticList.css';

const DiagnosticList = ({ diagnosticList }) => {
  return (
    <div className="panel">
      <h2 className="panel-header">Diagnostic List</h2>
      <div className="table-container">
        <table className="diagnostic-table">
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnosticList.map((item, index) => (
              <tr key={index}>
                <td className="w-30">{item.name}</td>
                <td className="w-50">{item.description}</td>
                <td className="w-20">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList;
