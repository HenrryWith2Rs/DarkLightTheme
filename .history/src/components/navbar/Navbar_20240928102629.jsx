import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (index) => {
    setSelected(index);
  };

  const items = [
    { icon: '⚙️', title: 'Options' },
    // { icon: '🛡️', title: 'Legendary' },
    // { icon: '💀', title: 'Skulls On (5)' },
    // { icon: '▶️', title: 'Start' },
  ];

  return (
    <nav className="navbar">
      {items.map((item, index) => (
        <div key={index} className={`card ${selected === index ? 'selected' : ''}`} onClick={() => handleSelect(index)}>
          <div className="icon-section">
            <div className="icon">{item.icon}</div>
          </div>
          <div className="title-section">
            <div className="title">{item.title}</div>
          </div>
          <div className="underline" />
        </div>
      ))}
    </nav>
  );
};

export default Navbar;
