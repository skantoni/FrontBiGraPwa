import '../../style/home.css';
import SearchInput from '../searchInput.jsx';
import DropDownButton from '../DropDownButton.jsx';
import ListIt from '../animatedIcons/listIt.jsx'
import { useNavigate } from "react-router-dom";

function Header_Home({ onMenuClick }) {
    const navigate = useNavigate();
    return (
        <>
            <div className="header_home">
                <section className="one">
                    <button className="menu-btn" onClick={onMenuClick} aria-label="Abrir menu">
                        <i className="bi bi-list"></i>
                    </button>
                    <SearchInput />
                </section>
                <section className="two">
                    <DropDownButton />
                    <div className="icon">
                        <i className="bi bi-bell"></i>
                    </div>
                    <div className="icon" onClick={() => { navigate("/homeAdmin"); }}>
                        <i className="bi bi-gear"></i>
                    </div>
                </section>
            </div>
        </>
    );
}
export default Header_Home;