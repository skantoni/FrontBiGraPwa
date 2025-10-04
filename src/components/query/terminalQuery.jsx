import LineEditor from './terminal.jsx'

function TerminalQuery() {
    return (
        <div>
            <div className="terminal_header_query">
                <span>
                    <h1>Caixa de Pesquisas</h1>
                </span>
                <span>
                    <i class="bi bi-arrows-expand pointer"></i>
                </span>
            </div>
            <LineEditor />
        </div>
    )
}

export default TerminalQuery;