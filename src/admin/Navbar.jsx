import React from "react";
import '../style/Navbar.css';

function Navbar({ onMenuClick }) {
  return (
    <header className="navbar">
      <button className="menu-btn" onClick={onMenuClick} aria-label="Abrir menu">
        <i className="bi bi-list show-admin-nav"></i>
      </button>
      <div className="brand">Administrador</div>
      <div className="mini_nav">
        <nav className="links" aria-label="menu principal">
          <a href="#">Configuração</a>
          <a href="#">Permissões</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;