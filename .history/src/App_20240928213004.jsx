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
      <Topbar />
      <main className="content">
        <Sidebar />
        <Content />
      </main>
    </div>
  );
}

export default App;
