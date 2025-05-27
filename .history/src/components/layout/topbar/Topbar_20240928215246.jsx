import React from 'react';
import './Topbar.css';
import logo from '../../../assets/logo.png';

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="topbar-logo">
        <img src={logo} alt="logo" />
      </div>
      <div className="topbar-buttons">
        <div>1</div>
        <div>2</div>
        <div>3</div>
      </div>
    </div>
  );
};

export default Topbar;
