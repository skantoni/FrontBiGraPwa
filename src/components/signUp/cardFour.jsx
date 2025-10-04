import SelectorDataBase from '../selectorDataBase.jsx'
import Button_primary from '../button_primary.jsx'

function CardFour({nextStep}) {
    return (
        <>
            <main>
                <div className="cards">
                    <h1>Base de dados do sistema</h1>
                    <p>A empresa a que pertence adicionou as seguintes base de dados do sistema.</p>
                    <SelectorDataBase/>
                    <p style={{fontSize: '11px' }}>Contacte sua empresa para adicionar mais <br /> base de dados</p>
                    <div onClick={nextStep} className="w-[87px]">
                        <Button_primary />
                    </div>
                </div>
            </main>
        </>
    )
}

export default CardFour;