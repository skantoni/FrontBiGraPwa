import { Outlet } from "react-router-dom";
import LanguageSelector from '../selector.jsx'
import Button_primary from '../button_primary.jsx'

function CardOne({ nextStep }) {
    return (
        <main>
            <div className="cards cardOne">
                <h1>Selecione uma língua</h1>
                <p>Este idioma será usado em todo o SmartBi e será o padrão para novos usuários.</p>
                <p>De momento apenas possuí a versão <span>Portuguesa</span></p>
                <LanguageSelector />
                <div onClick={nextStep} className="w-[87px]">
                    <Button_primary />
                </div>
            </div>
        </main>
    )
}

export default CardOne;