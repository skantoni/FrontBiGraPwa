import Chart37 from "../../charts/chart37"
import Chart1 from "../../charts/chart1"
import EnhancedTable from "../../elements/table"

function Inicio(params) {
    return (
        <div className="main_inicio">
            <div className="inicio_header">
                <div className="inicio_date">
                    <i class="bi bi-calendar-week"></i>
                    <span>Última atualização: Aug 2025-Aug 2025</span>
                </div>
                <div className="inicio_date">
                    <i class="bi bi-cloud-arrow-down"></i>
                    <span>Exportar CSV</span>
                </div>
            </div>
            <div className="main_graph">
                <div className="main_graph_card">
                    <Chart37 />
                </div>
                <div className="main_graph_card">
                    <Chart1 />
                </div>
            </div>
            <div className="main_list">
                <div className="main_list_header">
                    <i class="bi bi-clock-history"></i>
                    <h3>Consultas recentes</h3>
                </div>
                <div className="main_label_hist">
                    <div className="main_label_one">
                        <span>Nome</span>
                    </div>
                    <div className="main_label_two">
                        <span>Datas</span>
                    </div>
                </div>
                <EnhancedTable />
            </div>
        </div>
    )
}

export default Inicio;
