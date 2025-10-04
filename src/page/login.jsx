import '../style/login.css'
import Checkbox from '../components/cheackbox_one.jsx';
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    return (
        <>
            <div className='w-full h-screen bg-back-color flex justify-center items-center'>
                <main>
                    <header>
                        <h1>SmartBi RCS</h1>
                    </header>
                    <div className="container">
                        <div className="content">
                            <div className="login">
                                <div className="title">
                                    <h2>Faça seu Login</h2>
                                </div>
                                <div className="form">
                                    <form action="" method="post">
                                        <div className="user-box">
                                            <input type="text" name="" required="" id="email" placeholder='rcs@gmail.com' />
                                            <label>email</label>
                                        </div>
                                        <div className="user-box">
                                            <input type="password" name="" required="" id="password" placeholder='******' />
                                            <label>Senha</label>
                                        </div>
                                        <div className="span" id="signInMessage"
                                            style={{ color: "rgb(193, 29, 29)", display: "none", margin: "-10px 0" }}></div>
                                        <div className="ckeckbox">
                                            <Checkbox />
                                        </div>
                                        <div className="input">
                                            <button type="submit" id="submitSignIn" className='login-button' onClick={e => { e.preventDefault(); navigate("/signUp"); }}>
                                                <span>Entrar</span>
                                            </button>
                                        </div>
                                    </form>
                                </div>
                                <div className="bottom">
                                    <p>Esqueçeu sua senha? <a href="#"> Entre em contacto</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <footer>
                        <p>© 2025 RCS. Todos os direitos reservados.</p>
                    </footer>
                </main>
            </div>
        </>
    )
}

export default Login;