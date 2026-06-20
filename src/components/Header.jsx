import React from 'react';
import { Home, Users, Calendar, MessageCircle, CreditCard, Settings, MoreVertical } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header panel">
      <div className="logo">
        <img src="/TestLogo.svg" alt="Tech.Care" style={{height: '32px'}} onError={(e) => { e.target.style.display = 'none'; }} />
        <span className="logo-text">Tech.Care</span>
      </div>
      
      <nav className="nav-links">
        <a href="#" className="nav-link"><Home size={18} /> Overview</a>
        <a href="#" className="nav-link active"><Users size={18} /> Patients</a>
        <a href="#" className="nav-link"><Calendar size={18} /> Schedule</a>
        <a href="#" className="nav-link"><MessageCircle size={18} /> Message</a>
        <a href="#" className="nav-link"><CreditCard size={18} /> Transactions</a>
      </nav>

      <div className="user-profile">
        <img src="https://ui-avatars.com/api/?name=Dr.+Jose&background=01F0D0&color=fff" alt="Dr. Jose" className="avatar" />
        <div className="user-info">
          <span className="user-name">Dr. Jose Simmons</span>
          <span className="user-role">General Practitioner</span>
        </div>
        <div className="user-actions">
          <Settings size={20} color="#072635" />
          <MoreVertical size={20} color="#072635" />
        </div>
      </div>
    </header>
  );
};

export default Header;
