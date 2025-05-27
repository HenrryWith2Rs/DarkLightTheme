// src/App.jsx
import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import './App.css';
import Navbar from './components/navbar/Navbar';
import LoginForm from './components/login/LoginForm';
function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`App ${theme}`}>
      <Navbar />
      <main>
        <p>This is the main content area.</p>
        <p>You have choseen {theme} theme</p>
      </main>
    </div>
  );
}

export default App;
