import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { ArrowUp, ArrowDown, Activity, Thermometer, Heart } from 'lucide-react';
import './DiagnosisHistory.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DiagnosisHistory = ({ history }) => {
  const chartData = history.slice(0, 6).reverse();

  const data = {
    labels: chartData.map(d => `${d.month.substring(0,3)}, ${d.year}`),
    datasets: [
      {
        label: 'Systolic',
        data: chartData.map(d => d.blood_pressure.systolic.value),
        borderColor: '#E66FD2',
        backgroundColor: '#E66FD2',
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Diastolic',
        data: chartData.map(d => d.blood_pressure.diastolic.value),
        borderColor: '#8C82F6',
        backgroundColor: '#8C82F6',
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        min: 60,
        max: 180,
      }
    }
  };

  const latest = history[0];

  const getStatusIcon = (levels) => {
    if (levels === 'Higher than Average') return <ArrowUp size={14} />;
    if (levels === 'Lower than Average') return <ArrowDown size={14} />;
    return null;
  };

  return (
    <div className="panel">
      <h2 className="panel-header">Diagnosis History</h2>
      
      <div className="chart-container-bg">
        <div className="chart-header">
          <h3>Blood Pressure</h3>
          <span className="date-filter">Last 6 months <span style={{fontSize:'12px'}}>▼</span></span>
        </div>
        
        <div className="chart-content">
          <div className="chart-wrapper">
            <Line options={options} data={data} />
          </div>
          
          <div className="chart-stats">
            <div className="stat-group">
              <div className="stat-label">
                <span className="dot pink"></span> Systolic
              </div>
              <div className="stat-value">{latest.blood_pressure.systolic.value}</div>
              <div className="stat-status">
                {getStatusIcon(latest.blood_pressure.systolic.levels)}
                {latest.blood_pressure.systolic.levels}
              </div>
            </div>
            
            <div className="divider"></div>
            
            <div className="stat-group">
              <div className="stat-label">
                <span className="dot purple"></span> Diastolic
              </div>
              <div className="stat-value">{latest.blood_pressure.diastolic.value}</div>
              <div className="stat-status">
                {getStatusIcon(latest.blood_pressure.diastolic.levels)}
                {latest.blood_pressure.diastolic.levels}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="metrics-cards">
        <div className="metric-card bg-blue">
          <div className="metric-icon-wrapper"><Activity size={48} color="#000" /></div>
          <div className="metric-title">Respiratory Rate</div>
          <div className="metric-val">{latest.respiratory_rate.value} bpm</div>
          <div className="metric-stat">{latest.respiratory_rate.levels}</div>
        </div>
        <div className="metric-card bg-red">
          <div className="metric-icon-wrapper"><Thermometer size={48} color="#000" /></div>
          <div className="metric-title">Temperature</div>
          <div className="metric-val">{latest.temperature.value}°F</div>
          <div className="metric-stat">{latest.temperature.levels}</div>
        </div>
        <div className="metric-card bg-pink">
          <div className="metric-icon-wrapper"><Heart size={48} color="#000" /></div>
          <div className="metric-title">Heart Rate</div>
          <div className="metric-val">{latest.heart_rate.value} bpm</div>
          <div className="metric-stat">
            {getStatusIcon(latest.heart_rate.levels)}
            <span style={{marginLeft: '4px'}}>{latest.heart_rate.levels}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisHistory;
