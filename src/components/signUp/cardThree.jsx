import Checkbox from '../../components/toogleSwitch.jsx'
import Button_primary from '../button_primary.jsx'

function CardThree({ nextStep }) {
    return (
        <>
            <main>
                <div className="cards">
                    <h1>Termos e condiçoes de Serviço</h1>
                    <p></p>
                    <p>Ao prosseguires concordas com todos os termos e <span>condições de serviços</span> impostos pela plataforma.</p>
                    <div className="ckeckbox">
                        <Checkbox />
                    </div>
                    <p></p>
                        <hr />
                    <p></p>
                    <div onClick={nextStep} className="w-[87px]">
                        <Button_primary />
                    </div>
                </div>
            </main>
        </>
    )
}

export default CardThree;