import React from 'react';
import styled from 'styled-components';

function Visualizar({ onClick }) {
  return (
    <StyledWrapper>
      <button className="visualizar-btn" onClick={onClick}>
        <i class="bi bi-bar-chart"></i>
        Visualizar
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  button {
    border: none;
    display: flex;
    padding: 0.55rem 1.2rem;
    background-color: var(--text-color-secondry);
    color: #ffffff;
    font-size: 0.65rem;
    line-height: 1rem;
    font-weight: 700;
    text-align: center;
    cursor: pointer;
    text-transform: uppercase;
    vertical-align: middle;
    align-items: center;
    border-radius: 0.5rem;
    user-select: none;
    gap: 0.75rem;
    box-shadow: var(--box-shadow);
    transition: all 0.6s ease;
  }

  button:hover {
    box-shadow: none;
  }

  button:focus,
  button:active {
    opacity: 0.85;
    box-shadow: none;
  }

  button svg {
    width: 1.25rem;
    height: 1.25rem;
  }`;

export default Visualizar;
