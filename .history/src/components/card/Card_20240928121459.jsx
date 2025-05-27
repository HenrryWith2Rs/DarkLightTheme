import React from 'react';
import './Card.css';

const Card = ({ icon, title }) => {
  return (
    <div className="card">
      <div className="icon-title-wrapper">
        <div className="icon-section">
          <div className="icon">{icon}</div>
        </div>
        <div className="title-section">
          <div className="title">{title}</div>
        </div>
      </div>

      <div className="underline" />
    </div>
  );
};

export default Card;
