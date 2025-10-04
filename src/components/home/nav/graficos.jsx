import React from 'react';
import ButtonDownload from '../../elements/buttonDownload';
import Switch from '../../toogleSwitch';

import Chart1 from '../../charts/chart1';
import Chart2 from '../../charts/chart2';
import Chart3 from '../../charts/chart3';
import Chart4 from '../../charts/chart4';
import Chart5 from '../../charts/chart5';
import Chart6 from '../../charts/chart6';
import Chart7 from '../../charts/chart7';
import Chart8 from '../../charts/chart8';
import Chart9 from '../../charts/chart9';
import Chart10 from '../../charts/chart10';
import Chart11 from '../../charts/chart11';
import Chart12 from '../../charts/chart12';
import Chart13 from '../../charts/chart13';
import Chart14 from '../../charts/chart14';
import Chart15 from '../../charts/chart15';
import Chart16 from '../../charts/chart16';
import Chart17 from '../../charts/chart17';
import Chart18 from '../../charts/chart18';
import Chart19 from '../../charts/chart19';
import Chart20 from '../../charts/chart20';
import Chart21 from '../../charts/chart21';
import Chart22 from '../../charts/chart22';
import Chart23 from '../../charts/chart23';
import Chart24 from '../../charts/chart24';
import Chart25 from '../../charts/chart25';
import Chart26 from '../../charts/chart26';
import Chart27 from '../../charts/chart27';
import Chart28 from '../../charts/chart28';
import Chart29 from '../../charts/chart29';
import Chart30 from '../../charts/chart30';
import Chart31 from '../../charts/chart31';
import Chart32 from '../../charts/chart32';
import Chart33 from '../../charts/chart33';
import Chart34 from '../../charts/chart34';
import Chart35 from '../../charts/chart35';
import Chart36 from '../../charts/chart36';
import Chart37 from '../../charts/chart37';
import Chart38 from '../../charts/chart38';
import Chart39 from '../../charts/chart39';
import Chart40 from '../../charts/chart40';
import Chart41 from '../../charts/chart41';
import Chart42 from '../../charts/chart42';

const charts = [
  { name: 'Gráfico 1', component: Chart1 },
  { name: 'Gráfico 2', component: Chart2 },
  { name: 'Gráfico 3', component: Chart3 },
  { name: 'Gráfico 4', component: Chart4 },
  { name: 'Gráfico 5', component: Chart5 },
  { name: 'Gráfico 6', component: Chart6 },
  { name: 'Gráfico 7', component: Chart7 },
  { name: 'Gráfico 8', component: Chart8 },
  { name: 'Gráfico 9', component: Chart9 },
  { name: 'Gráfico 10', component: Chart10 },
  { name: 'Gráfico 11', component: Chart11 },
  { name: 'Gráfico 12', component: Chart12 },
  { name: 'Gráfico 13', component: Chart13 },
  { name: 'Gráfico 14', component: Chart14 },
  { name: 'Gráfico 15', component: Chart15 },
  { name: 'Gráfico 16', component: Chart16 },
  { name: 'Gráfico 17', component: Chart17 },
  { name: 'Gráfico 18', component: Chart18 },
  { name: 'Gráfico 19', component: Chart19 },
  { name: 'Gráfico 20', component: Chart20 },
  { name: 'Gráfico 22', component: Chart22 },
  { name: 'Gráfico 23', component: Chart23 },
  { name: 'Gráfico 24', component: Chart24 },
  { name: 'Gráfico 25', component: Chart25 },
  { name: 'Gráfico 26', component: Chart26 },
  { name: 'Gráfico 27', component: Chart27 },
  { name: 'Gráfico 28', component: Chart28 },
  { name: 'Gráfico 29', component: Chart29 },
  { name: 'Gráfico 30', component: Chart30 },
  { name: 'Gráfico 31', component: Chart31 },
  { name: 'Gráfico 32', component: Chart32 },
  { name: 'Gráfico 33', component: Chart33 },
  { name: 'Gráfico 34', component: Chart34 },
  { name: 'Gráfico 35', component: Chart35 },
  { name: 'Gráfico 36', component: Chart36 },
  { name: 'Gráfico 37', component: Chart37 },
  { name: 'Gráfico 38', component: Chart38 },
  { name: 'Gráfico 39', component: Chart39 },
  { name: 'Gráfico 40', component: Chart40 },
  { name: 'Gráfico 41', component: Chart41 },
];

function Graficos() {
  return (
    <div className="main_graficos">
      <div className="main_graph_header">
        <ButtonDownload />
      </div>
      <div className="main_graph_cards">
        {charts.map((chart, idx) => {
          const ChartComponent = chart.component;
          return (
            <div className="main_graph_card" key={idx}>
              <div className="main_graph_container">
                <ChartComponent />
              </div>
              <div className="main_grapf_content">
                <span>{chart.name}</span>
                <div className="main_switch">
                  <Switch />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Graficos;
