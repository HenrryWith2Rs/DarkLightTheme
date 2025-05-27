// src/App.jsx
import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import './App.css';
import Navbar from './components/navbar/Navbar2';
import LoginForm from './components/login/LoginForm';
function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`App ${theme}`}>
      <Navbar />
      <main>
        <LoginForm />
      </main>
    </div>
  );
}

export default App;
