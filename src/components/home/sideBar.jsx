import SelectorSideBar from '../selecterSideBar.jsx';
import SelectorHistory from '../selectionHistory.jsx';
import BottomSideBar from '../seletionBottomSideBar.jsx';

function SideBar({ setActiveScreen, activeScreen, navigate }) {
    return (
        <div className="sideBar">
            <h1>SmartBI</h1>
            <SelectorSideBar
                setActiveScreen={setActiveScreen}
                activeScreen={activeScreen}
                navigate={navigate}
            />
            <SelectorHistory />
            <BottomSideBar />
        </div>
    )
}

export default SideBar;