import React from 'react';
import './Card.css';

const Cards = ({ icon, title }) => {
  return (
    <div className="card">
      <div className="icon-section">
        <div className="icon">{<icon />}</div>
      </div>
      <div className="title-section">
        <div className="title">{title}</div>
      </div>
      <div className="underline" />
    </div>
  );
};

export default Cards;
