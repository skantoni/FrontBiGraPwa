import React, { useState } from "react";
import "../style/SidebarAdmin.css";

function SidebarAdmin() {
  const [active, setActive] = useState("Geral");

  return (
    <div className="sidebar">
      <ul className="sidebar-links">
        <div className={active === "Geral" ? "list-admin active" : "list-admin"} onClick={() => setActive("Geral")}>
          <li>
              <a href="#Geral" >
              <i className="bi bi-gear"></i> Geral
            </a>
          </li>
        </div>

        <div className={active === "Autenticação" ? "list-admin active" : "list-admin"} onClick={() => setActive("Autenticação")}>
          <li>
              <a href="#Autenticação">
              <i className="bi bi-lock"></i> Autenticação
            </a>
          </li>
        </div>

        <li className="divisor"></li>

        <div className={active === "E-mail" ? "list-admin active" : "list-admin"} onClick={() => setActive("E-mail")}>
          <li>
              <a href="#E-mail">
              <i className="bi bi-envelope"></i> E-mail
            </a>
          </li>
        </div>

         <div className={active === "Notificação" ? "list-admin active" : "list-admin"} onClick={() => setActive("Notificação")}>
          <li>
              <a href="#Notificação">
              <i className="bi bi-bell"></i> Notificação
            </a>
          </li>
        </div>

        <div className={active === "Actualizações" ? "list-admin active" : "list-admin"} onClick={() => setActive("Actualizações")}>
          <li>
              <a href="#Actualizações" >
              <i className="bi bi-arrow-clockwise"></i> Actualizações
            </a>
          </li>
        </div>

        <li className="divisor"></li>

        <div className={active === "Localizaçao" ? "list-admin active" : "list-admin"} onClick={() => setActive("Localizaçao")}>
          <li>
            <a href="#Localizaçao">
              <i className="bi bi-globe2"></i> Localizaçao
            </a>
          </li>
        </div>
        
      </ul>
    </div>
  );
}

export default SidebarAdmin;
