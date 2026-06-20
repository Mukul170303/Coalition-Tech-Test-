import React from 'react';
import { Download } from 'lucide-react';
import './LabResults.css';

const LabResults = ({ results }) => {
  return (
    <div className="panel lab-results">
      <h2 className="panel-header">Lab Results</h2>
      <div className="results-list">
        {results.map((result, index) => (
          <div key={index} className="result-item">
            <span className="result-name">{result}</span>
            <Download size={20} className="download-icon" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;
