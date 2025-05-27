import React from 'react';
import './Card.css';

const Card = ({ icon: Icon, title }) => {
  return (
    <div className="card">
      <div className="icon-section">
        <Icon className="icon" />
      </div>
      <div className="title-section">
        <div className="title">{title}</div>
      </div>
      <div className="underline" />
    </div>
  );
};

export default Card;
