import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from "react-router-dom";

const options = [
  { id: 'option-1', label: 'Perguntar' },
  { id: 'option-2', label: 'Codificar' },
];

const Radio = () => {
  const [selected, setSelected] = useState('all');
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Fecha ao clicar fora
  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  const displayLabel =
    selected === 'all'
      ? 'Nova Consulta'
      : options.find(opt => opt.id === selected)?.label;

  const handleSelect = (id) => {
    setSelected(id);
    setOpen(false);
  };

  return (
    <StyledWrapper>
      <div
        className="select"
        tabIndex={0}
        ref={dropdownRef}
        onBlur={() => setOpen(false)}
      >
        <div
          className="selected"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{displayLabel}</span>
          <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512" className={`arrow${open ? ' open' : ''}`}>
            <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
          </svg>
        </div>
        <div className={`options${open ? ' show' : ''}`}>
          <div className="newOptions">
            {options.map(opt => (
              <div key={opt.id} title={opt.label}>
                <input
                  id={opt.id}
                  name="option"
                  type="radio"
                  checked={selected === opt.id}
                  onChange={() => handleSelect(opt.id)}
                  style={{ display: 'none' }}
                />
                <div className="cardOption">
                  <label
                    className="option"
                    htmlFor={opt.id}
                    data-txt={opt.label}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => {
                      handleSelect(opt.id);
                      if (opt.id === 'option-1') {
                        navigate("/query");
                      }
                      else if (opt.id === 'option-2') {
                        navigate("/lanquery");
                      }
                    }}
                  >
                    {opt.label}
                  </label>
                  <i className="bi bi-plus-lg"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .select {
    width: fit-content;
    cursor: pointer;
    position: relative;
    color: white;
    z-index: 1000;
    outline: none;
    margin-left: 10px;
  }

  .selected {
    background-color: var(--text-color-secondry);
    padding: 5px 10px;
    border-radius: 5px;
    font-size: 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-width: 154px;
    user-select: none;
  }

  .arrow {
    margin-left: 10px;
    height: 10px;
    width: 25px;
    fill: white;
    transition: transform 0.3s;
    transform: rotate(-90deg);
  }
  .arrow.open {
    transform: rotate(0deg);
  }

  .options {
    display: none;
    flex-direction: column;
    border-radius: 5px;
    padding: 10px;
    background-color: var(--text-color-white);
    color: var(--text-color-primary);
    position: absolute;
    left: 0;
    top: calc(100% + 5px);
    min-width: 152px;
    box-shadow: 0 2px 8px #0004;
    z-index: 2000;
  }
  .options.show {
    display: flex;
  }

  .option {
    cursor: pointer;
  }

  .cardOption {
    width: 100%;
    border-radius: 5px;
    padding: 5px 10px;
    transition: background 0.2s;
    font-size: 15px;
    cursor: pointer;
    color: var(--text-color-primary);
    margin-bottom: 5px;
    border-bottom: var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cardOption i {
    font-size: 12px;
    display: flex;
  }
  .cardOption:last-child {
    margin-bottom: 0;
    border-bottom: none;
  }
  .cardOption:hover {
    color: var(--text-color-secondry);
    transition: 0.4s;
    background-color: #509ee310;
  }
  @media (max-width: 410px) {
    .select span {
      display: none;
    }
    .selected {
      min-width: auto;
      padding: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .arrow {
      margin-left: 0;
    }
  }
`;

export default Radio;
