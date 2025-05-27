// src/App.jsx
import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import './App.css';
import Topbar from './components/layout/topbar/Topbar';
import Sidebar from './components/layout/sidebar/Sidebar';
import Content from './components/content/Content';

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`App ${theme}`}>
      <div className="layout">
        <Sidebar />
        <div className="main-content">
          <Topbar />
          <Content />
        </div>
      </div>
    </div>
  );
}

export default App;
