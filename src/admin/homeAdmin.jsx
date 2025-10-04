import React, { useState, useEffect } from 'react';
import '../style/home.css'
import Navbar from './Navbar.jsx'
import SidebarAdmin from "./SidebarAdmin.jsx"
import Card from "./Card.jsx"

function HomeAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 800);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 800);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 800);
            if (window.innerWidth <= 800) setSidebarOpen(false);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleOverlayClick = () => {
        if (isMobile) setSidebarOpen(false);
    };

    return (
        <div className={`home${sidebarOpen ? ' sidebar-open' : ''}`}>
            <Navbar onMenuClick={() => setSidebarOpen(v => !v)} />
            <div className={`lateral${sidebarOpen ? ' show' : ''}`}>
                <SidebarAdmin />
            </div>
            <main className="main">
                <Card />
            </main>
            {sidebarOpen && isMobile && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: '#0007',
                        zIndex: 9999,
                    }}
                    onClick={handleOverlayClick}
                />
            )}
        </div>
    )
}

export default HomeAdmin;