import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from "react-router-dom";

const SelectorSideBar = ({ setActiveScreen, activeScreen, navigate }) => {
  const navOptions = [
    { id: 'inicio', icon: 'bi-house', label: 'Inicio' },
    { id: 'debug1', icon: 'bi-bar-chart-line', label: 'Gráficos' },
    { id: 'debug2', icon: 'bi-database', label: 'Base de Dados' },
    { id: 'debug3', icon: 'bi-folder-plus', label: 'Adicionar data' },
  ];

  const handleClick = (id) => {
    if (id === 'inicio' && navigate) {
      navigate('/home');
    } else {
      setActiveScreen(id);
    }
  };

  return (
    <StyledWrapper>
      <div className="input">
        {navOptions.map((opt, idx) => (
          <React.Fragment key={opt.id}>
            {idx === 1 && <h2>Navegação</h2>}
            {idx === 4 && <h2>Histórico</h2>}
            <button
              className={`value${activeScreen === opt.id ? ' active' : ''}`}
              onClick={() => handleClick(opt.id)}
              tabIndex={0}
            >
              <i className={`bi ${opt.icon}`}></i>
              <span>{opt.label}</span>
            </button>
          </React.Fragment>
        ))}
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .input {
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: var(--text-color-white);
    justify-content: center;
  }

  .input h2 {
    color: var(--text-color-secondry);
    font-size: 12px;
    font-weight: bold;
    margin: 2px 0;
    text-transform: uppercase;
  }

  .input span,
  .input i {
    color: var(--text-color-primary);
    font-size: 14px;
    font-weight: 700;
  }
  
  .input i {
    color: var(--text-color-secondry);
  }

  .value {
    background-color: transparent;
    border: none;
    padding: 0.5rem 0.5rem 0.5rem 0.6rem;
    color: white;
    display: flex;
    position: relative;
    gap: 5px;
    cursor: pointer;
    border-radius: 4px;
    margin-bottom: 4px;
    transition: 0.4s;
  }

  .value.active,
  .value:focus {
    color: var(--text-color-secondry);
    background-color: rgba(80, 158, 227, 0.10);
    outline: none;
  }

  .value::before {
    content: "";
    position: absolute;
    top: 4px;
    left: -10px;
    width: 5px;
    height: 80%;
    background-color: var(--text-color-secondry);
    border-radius: 5px;
    opacity: 0;
    transition: opacity 0.4s;
  }

  .value.active::before,
  .value:focus::before {
    opacity: 1;
  }

  .value svg {
    width: 15px;
  }
`;

export default SelectorSideBar;
