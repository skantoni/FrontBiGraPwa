import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import Header_Home from '../components/home/header.jsx';
import SideBar from '../components/home/sideBar.jsx';
import Inicio from '../components/home/nav/inicio.jsx';
import Graficos from '../components/home/nav/graficos.jsx';
import BaseDeDados from '../components/home/nav/daseDeDados.jsx';
import More from '../components/home/nav/more.jsx';

function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 800);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 800);
  const [activeScreen, setActiveScreen] = useState('inicio'); // <--- NOVO

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 800);
      if (window.innerWidth <= 800) setSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleOverlayClick = () => {
    if (isMobile) setSidebarOpen(false);
  };

  // Função para renderizar o componente correto
  const renderScreen = () => {
    switch (activeScreen) {
      case 'inicio':
        return <Inicio />;
      case 'debug1':
        return <Graficos />;
      case 'debug2':
        return <BaseDeDados />;
      case 'debug3':
        return <More />;
      default:
        return <Inicio />;
    }
  };

  return (
    <div className={`home${sidebarOpen ? ' sidebar-open' : ''}`}>
        <div className="header">
            <Header_Home onMenuClick={() => setSidebarOpen(v => !v)} />
        </div>
        <div className={`lateral${sidebarOpen ? ' show' : ''}`}>
            <SideBar setActiveScreen={setActiveScreen} activeScreen={activeScreen} />
        </div>
        <main className="main">
            {renderScreen()}
        </main>
        {sidebarOpen && isMobile && (
            <div
                style={{
                position: 'fixed',
                inset: 0,
                background: '#0007',
                zIndex: 9999,
            }}
            onClick={handleOverlayClick}
            />
        )}
    </div>
  );
}

export default Home;