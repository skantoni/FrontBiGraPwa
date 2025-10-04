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
import Visualizar from '../components/elements/visualizar.jsx'
import InputGpt from '../components/elements/inputGpt.jsx';
import '../style/query.css';
import '../style/lanquery.css';

import Chart1 from '../components/charts/chart1';
import Chart2 from '../components/charts/chart2';
import Chart3 from '../components/charts/chart3';
import Chart4 from '../components/charts/chart4';
import Chart5 from '../components/charts/chart5';
import Chart6 from '../components/charts/chart6';
import Chart7 from '../components/charts/chart7';
import Chart8 from '../components/charts/chart8';
import Chart9 from '../components/charts/chart9';
import Chart10 from '../components/charts/chart10';
import Chart11 from '../components/charts/chart11';
import Chart12 from '../components/charts/chart12';
import Chart13 from '../components/charts/chart13';
import Chart14 from '../components/charts/chart14';
import Chart15 from '../components/charts/chart15';
import Chart16 from '../components/charts/chart16';
import Chart17 from '../components/charts/chart17';
import Chart18 from '../components/charts/chart18';
import Chart19 from '../components/charts/chart19';
import Chart20 from '../components/charts/chart20';
import Chart21 from '../components/charts/chart21';
import Chart22 from '../components/charts/chart22';
import Chart23 from '../components/charts/chart23';
import Chart24 from '../components/charts/chart24';
import Chart25 from '../components/charts/chart25';
import Chart26 from '../components/charts/chart26';
import Chart27 from '../components/charts/chart27';
import Chart28 from '../components/charts/chart28';
import Chart29 from '../components/charts/chart29';
import Chart30 from '../components/charts/chart30';
import Chart31 from '../components/charts/chart31';
import Chart32 from '../components/charts/chart32';
import Chart33 from '../components/charts/chart33';
import Chart34 from '../components/charts/chart34';
import Chart35 from '../components/charts/chart35';
import Chart36 from '../components/charts/chart36';
import Chart37 from '../components/charts/chart37';
import Chart38 from '../components/charts/chart38';
import Chart39 from '../components/charts/chart39';
import Chart40 from '../components/charts/chart40';
import Chart41 from '../components/charts/chart41';
import Chart42 from '../components/charts/chart42';

const charts = [
  { name: 'Chart 1', icon: 'bi-bar-chart', component: Chart1 },
  { name: 'Chart 2', icon: 'bi-bar-chart', component: Chart2 },
  { name: 'Chart 3', icon: 'bi-bar-chart', component: Chart3 },
  { name: 'Chart 4', icon: 'bi-bar-chart', component: Chart4 },
  { name: 'Chart 5', icon: 'bi-bar-chart', component: Chart5 },
  { name: 'Chart 6', icon: 'bi-bar-chart', component: Chart6 },
  { name: 'Chart 7', icon: 'bi-bar-chart', component: Chart7 },
  { name: 'Chart 8', icon: 'bi-bar-chart', component: Chart8 },
  { name: 'Chart 9', icon: 'bi-bar-chart', component: Chart9 },
  { name: 'Chart 10', icon: 'bi-bar-chart', component: Chart10 },
  { name: 'Chart 11', icon: 'bi-bar-chart', component: Chart11 },
  { name: 'Chart 12', icon: 'bi-bar-chart', component: Chart12 },
  { name: 'Chart 13', icon: 'bi-bar-chart', component: Chart13 },
  { name: 'Chart 14', icon: 'bi-bar-chart', component: Chart14 },
  { name: 'Chart 15', icon: 'bi-bar-chart', component: Chart15 },
  { name: 'Chart 16', icon: 'bi-bar-chart', component: Chart16 },
  { name: 'Chart 17', icon: 'bi-bar-chart', component: Chart17 },
  { name: 'Chart 18', icon: 'bi-bar-chart', component: Chart18 },
  { name: 'Chart 19', icon: 'bi-bar-chart', component: Chart19 },
  { name: 'Chart 20', icon: 'bi-bar-chart', component: Chart20 },
  { name: 'Chart 21', icon: 'bi-bar-chart', component: Chart21 },
  { name: 'Chart 22', icon: 'bi-bar-chart', component: Chart22 },
  { name: 'Chart 23', icon: 'bi-bar-chart', component: Chart23 },
  { name: 'Chart 24', icon: 'bi-bar-chart', component: Chart24 },
  { name: 'Chart 25', icon: 'bi-bar-chart', component: Chart25 },
  { name: 'Chart 26', icon: 'bi-bar-chart', component: Chart26 },
  { name: 'Chart 27', icon: 'bi-bar-chart', component: Chart27 },
  { name: 'Chart 28', icon: 'bi-bar-chart', component: Chart28 },
  { name: 'Chart 29', icon: 'bi-bar-chart', component: Chart29 },
  { name: 'Chart 30', icon: 'bi-bar-chart', component: Chart30 },
  { name: 'Chart 31', icon: 'bi-bar-chart', component: Chart31 },
  { name: 'Chart 32', icon: 'bi-bar-chart', component: Chart32 },
  { name: 'Chart 33', icon: 'bi-bar-chart', component: Chart33 },
  { name: 'Chart 34', icon: 'bi-bar-chart', component: Chart34 },
  { name: 'Chart 35', icon: 'bi-bar-chart', component: Chart35 },
  { name: 'Chart 36', icon: 'bi-bar-chart', component: Chart36 },
  { name: 'Chart 37', icon: 'bi-bar-chart', component: Chart37 },
  { name: 'Chart 38', icon: 'bi-bar-chart', component: Chart38 },
  { name: 'Chart 39', icon: 'bi-bar-chart', component: Chart39 },
  { name: 'Chart 40', icon: 'bi-bar-chart', component: Chart40 },
  { name: 'Chart 41', icon: 'bi-bar-chart', component: Chart41 },
  { name: 'Chart 42', icon: 'bi-graph-up', component: Chart42 },
];

function Lanquery() {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 800);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 800);
  const [showSection, setShowSection] = useState(false);
  const [activeScreen, setActiveScreen] = useState('inicio');
  const [selectedChartIdx, setSelectedChartIdx] = useState(0); // começa com Chart1
  const [isViewingChart, setIsViewingChart] = useState(false);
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
  /*const handleShowSection = () => setShowSection(true);*/
  const handleToggleSection = () => setShowSection(v => !v);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'inicio':
        return (
          <div className="query_main" >
            <div className="query_header">
              <div className="text">
                <h1>Nova Consulta</h1>
              </div>
              <div className="buttons">
                {isViewingChart && (
                  <div className="buttonSection">
                    <h2 onClick={() => setIsViewingChart(false)}>Voltar</h2>
                  </div>
                )}
                <div className="buttonSection">
                  <h2>Exportar</h2>
                  <i className="bi bi-cloud-arrow-down"></i>
                </div>
                <ButtonDoanload />
              </div>
            </div>

            <div className="lanquery_container">
              <div className="lanquery_content">
                {isViewingChart ? (
                  <div className="lanquery_content_one">
                    {React.createElement(charts[selectedChartIdx].component)}
                  </div>
                ) : (
                  <div className="lanquery_content_two">
                    <div className="lanquery_two_consult">
                      <h2>Faça sua primeira consulta</h2>
                      <span>pesquise utilizando linguagem natural, consultas, gráficos...</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="lanquery_bottom">
                <div className="lanquery_button_bottom">
                  <InputGpt />
                </div>
                <div className="lanquery_buttons_bottom">
                    <div className='lanquery_button'>
                      <Visualizar onClick={handleToggleSection} />
                    </div>
                    <div className='lanquery_button_icon'>
                      <i className="bi bi-chat-quote"></i>
                    </div>
                </div>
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
          navigate={navigate}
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
      {showSection && (
        <div className={`sidepanel ${showSection ? 'open' : ''}`}>
          <div className="sidepanel-content">
            <div className="sidepanel_header">
              <div className="sidebar_head">
                <i class="bi bi-bar-chart"></i>
                <h2>Gráficos</h2>
              </div>
              <i class="bi bi-x" onClick={handleHideSection}></i>
            </div>
            <div className="sidebar_container">
              {charts.map((chart, idx) => (
                <div
                  key={chart.name}
                  className={`sidebar_card${selectedChartIdx === idx ? ' active' : ''}`}
                  onClick={() => {
                    setSelectedChartIdx(idx);
                    setIsViewingChart(true);
                    //setShowSection(false);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <i className={`bi ${chart.icon}`}></i><br />
                  <span>{chart.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Lanquery;
