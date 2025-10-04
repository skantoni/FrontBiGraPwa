import { Outlet } from "react-router-dom";
import Button_primary from '../button_primary.jsx'

function CardTwo({ nextStep }) {
    return (
        <>
            <main>
                <div className="cards cardTwo">
                    <h1>Preencha com suas Informações</h1>
                    <p></p>
                    <div className="form">
                        <form action="" method="#">
                            <div className="user-box">
                                <input type="text" name="" required="" id="first-name" placeholder='Eliseu' />
                                <label>Primeiro Nome</label>
                            </div>
                            <div className="user-box">
                                <input type="text" name="" required="" id="second-name" placeholder='rcs' />
                                <label>Sobrenome</label>
                            </div>
                            <div className="user-box">
                                <input type="text" name="" required="" id="email" placeholder='rcs@gmail.com' />
                                <label>Email</label>
                            </div>
                            <div className="user-box">
                                <input type="text" name="" required="" id="email" placeholder='rcs@company.com' />
                                <label>Email da empresa</label>
                            </div>
                            <div className="user-box">
                                <input type="text" name="" required="" id="UID" placeholder='A234213' />
                                <label>Uid</label>
                            </div>
                            <div className="user-box">
                                <input type="password" name="" required="" id="password" placeholder='*******' />
                                <label>Senha</label>
                            </div>
                            <div className="user-box">
                                <input type="password" name="" required="" id="password" placeholder='*******' />
                                <label>Confirmar senha</label>
                            </div>
                        </form>
                    </div>
                    <div onClick={nextStep} className="w-[87px]">
                        <Button_primary />
                    </div>
                </div>
            </main>
        </>
    )
}

export default CardTwo