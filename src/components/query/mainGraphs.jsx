import { useState } from 'react';
import Chart1 from '../charts/chart1';
import Chart2 from '../charts/chart2';
import Chart3 from '../charts/chart3';
import Chart4 from '../charts/chart4';
import Chart5 from '../charts/chart5';
import Chart6 from '../charts/chart6';
import Chart7 from '../charts/chart7';
import Chart8 from '../charts/chart8';
import Chart9 from '../charts/chart9';
import Chart10 from '../charts/chart10';
import Chart11 from '../charts/chart11';
import Chart12 from '../charts/chart12';
import Chart13 from '../charts/chart13';
import Chart14 from '../charts/chart14';
import Chart15 from '../charts/chart15';
import Chart16 from '../charts/chart16';
import Chart17 from '../charts/chart17';
import Chart18 from '../charts/chart18';
import Chart19 from '../charts/chart19';
import Chart20 from '../charts/chart20';
import Chart21 from '../charts/chart21';
import Chart22 from '../charts/chart22';
import Chart23 from '../charts/chart23';
import Chart24 from '../charts/chart24';
import Chart25 from '../charts/chart25';
import Chart26 from '../charts/chart26';
import Chart27 from '../charts/chart27';
import Chart28 from '../charts/chart28';
import Chart29 from '../charts/chart29';
import Chart30 from '../charts/chart30';
import Chart31 from '../charts/chart31';
import Chart32 from '../charts/chart32';
import Chart33 from '../charts/chart33';
import Chart34 from '../charts/chart34';
import Chart35 from '../charts/chart35';
import Chart36 from '../charts/chart36';
import Chart37 from '../charts/chart37';
import Chart38 from '../charts/chart38';
import Chart39 from '../charts/chart39';
import Chart40 from '../charts/chart40';
import Chart41 from '../charts/chart41';
import Chart42 from '../charts/chart42';

function MainGraphics({ showSection, onToggleSection }) {
    // Array com todos os componentes dos charts
    const charts = [
        <Chart1 />, <Chart2 />, <Chart3 />, <Chart4 />, <Chart5 />, <Chart6 />, <Chart7 />, <Chart8 />, <Chart9 />, <Chart10 />,
        <Chart11 />, <Chart12 />, <Chart13 />, <Chart14 />, <Chart15 />, <Chart16 />, <Chart17 />, <Chart18 />, <Chart19 />, <Chart20 />,
        <Chart22 />, <Chart23 />, <Chart24 />, <Chart25 />, <Chart26 />, <Chart27 />, <Chart28 />, <Chart29 />, <Chart30 />,
        <Chart31 />, <Chart32 />, <Chart33 />, <Chart34 />, <Chart35 />, <Chart36 />, <Chart37 />, <Chart38 />, <Chart39 />, <Chart40 />,
        <Chart41 />, <Chart42 />
    ];

    // Estado para controlar o índice do chart atual
    const [currentChart, setCurrentChart] = useState(0);

    // Função para avançar
    const handleNext = () => {
        setCurrentChart((prev) => (prev + 1 < charts.length ? prev + 1 : 0));
    };

    // Função para recuar
    const handlePrev = () => {
        setCurrentChart((prev) => (prev - 1 >= 0 ? prev - 1 : charts.length - 1));
    };

    return (
        <div className="main_graph">
            <div className="container_graph">
                <div className="header_graph">
                    <h2>Gráficos</h2>
                    <i
                        className="bi bi-align-end"
                        style={{ cursor: 'pointer' }}
                        onClick={onToggleSection}
                        title={showSection ? "Fechar lateral" : "Abrir lateral"}
                    ></i>
                </div>
                <div className="graphics_graph">
                    {charts[currentChart]}
                </div>
                <div className="buttons_graph">
                    <button className="btn_graph" onClick={handlePrev}>
                        <i className="bi bi-arrow-left-short"></i>
                    </button>
                    <button className="btn_graph" onClick={handleNext}>
                        <i className="bi bi-arrow-right-short"></i>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MainGraphics;
