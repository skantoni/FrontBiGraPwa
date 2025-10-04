import { useNavigate } from "react-router-dom";
import ToogleSwitch from '../toogleSwitch.jsx'
import ButtonDone from '../buttonDone.jsx'
import ButtonCancel from '../buttonCancel.jsx'

function CardFive() {
    const navigate = useNavigate();

    return (
        <main>
            <div className="cards CardFive">
            <h1>Preferências de uso de dados</h1>
            <p>Para nos ajudar a melhorar a SmartBI, gostaríamos de coletar alguns dados sobre o uso do produto.</p>

            <div className="card">
                <div className="select">
                <ToogleSwitch />
                </div>
                <p>Permitir que a Metabase colete eventos de uso anonimamente</p>
            </div>

            <p>A coleta pode ser desativada a qualquer momento em suas configurações de administrador.</p>

            <div className='buttons'>
                <ButtonCancel onClick={() => navigate("/")} />
                <div className="space"></div>
                <ButtonDone onClick={() => navigate("/home")} />
            </div>
            </div>
        </main>
    )
}

export default CardFive;
