// Query.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header_Home from '../components/home/header.jsx';
import SideBar from '../components/home/sideBar.jsx';
import ButtonDoanload from '../components/elements/buttonDownload';
import DatabaseList from '../components/query/databaseTables.jsx';
import TerminalQuery from '../components/query/terminalQuery.jsx';
import MainGraphics from '../components/query/mainGraphs';
import Inicio from '../components/home/nav/inicio.jsx';
import Graficos from '../components/home/nav/graficos.jsx';
import BaseDeDados from '../components/home/nav/daseDeDados.jsx';
import More from '../components/home/nav/more.jsx';
import '../style/query.css';

function Query() {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 800);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 800);
  const [showSection, setShowSection] = useState(true); // section lateral com slide
  const [activeScreen, setActiveScreen] = useState('inicio'); // navegação principal
  const navigate = useNavigate();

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

  const handleHideSection = () => setShowSection(false);
  const handleShowSection = () => setShowSection(true);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'inicio':
        return (
          <div className="query_main">
            <div className="query_header">
              <div className="text">
                <h1>Nova Consulta</h1>
              </div>
              <div className="buttons">
                <div className="buttonSection">
                  <h2>Exportar</h2>
                  <i className="bi bi-cloud-arrow-down"></i>
                </div>
                <ButtonDoanload />
              </div>
            </div>

            <div className="query_container">
              <div className={`content${!showSection ? ' full' : ''}`}>
                <div className="content_one">
                  <MainGraphics
                    showSection={showSection}
                    onToggleSection={() => setShowSection(v => !v)}
                  />
                </div>
                <div className="content_two">
                  <TerminalQuery />
                  <div className="button_terminal">
                    <button>
                      <i className="bi bi-lightning-charge-fill"></i>
                    </button>
                  </div>
                </div>
              </div>

              {/* Section lateral com slide */}
              <div className={`section slide-section${showSection ? ' show' : ''}`}>
                <div className="query_header">
                  <span>
                    <i className="bi bi-database-check"></i>
                    <h1>Base de dados</h1>
                  </span>
                  <span onClick={handleHideSection} style={{ cursor: 'pointer' }}>
                    <i className="bi bi-x pointer"></i>
                  </span>
                </div>
                <DatabaseList />
              </div>
            </div>
          </div>
        );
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
        <SideBar
          setActiveScreen={setActiveScreen}
          activeScreen={activeScreen}
          navigate={navigate} // <-- passe o navigate
        />
      </div>
      <main className="main">{renderScreen()}</main>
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

export default Query;
