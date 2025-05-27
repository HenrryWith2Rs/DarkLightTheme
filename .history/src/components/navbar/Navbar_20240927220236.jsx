import React, { useState } from 'react';
import './Navbar.css'; // Import your CSS file

const Navbar = () => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (index) => {
    setSelected(index);
  };

  const icons = ['🏠', '🔍', '🔔', '⚙️']; // Example icons
  const titles = ['Home', 'Search', 'Alerts', 'Settings'];

  return (
    <nav className="navbar">
      {icons.map((icon, index) => (
        <div key={index} className={`card ${selected === index ? 'selected' : ''}`} onClick={() => handleSelect(index)}>
          <div className="icon">{icon}</div>
          <div className="title">{titles[index]}</div>
        </div>
      ))}
    </nav>
  );
};

export default Navbar;
