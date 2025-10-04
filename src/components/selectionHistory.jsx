import React, { useState } from 'react';
import styled from 'styled-components';

const navOptions = [
  { id: 'debug1', label: 'Debug Tester' },
  { id: 'debug2', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug3', label: 'Debug Tester' },
  { id: 'debug4', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
  { id: 'debug5', label: 'Debug Tester' },
];

const SelectorHistory = () => {
  const [active, setActive] = useState(null);

  return (
    <StyledWrapper>
      <div className="input">
        <h2>Histórico</h2>
        <div className="scroll">
            {navOptions.map((opt) => (
            <button
                key={opt.id}
                className={`value${active === opt.id ? ' active' : ''}`}
                onClick={() => setActive(opt.id)}
                tabIndex={0}
            >
                <span>{opt.label}</span>
            </button>
            ))}
        </div>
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

  .input .scroll {
    max-height: calc(73vh - 90px);;
    overflow-y: auto;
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
    width: 100%;
  }
  
  .value:hover {
    color: var(--text-color-secondry);
    background-color: rgba(80, 158, 227, 0.10);
  }

  .value span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    display: block;
  }

  .value.active,
  .value:focus {
    color: var(--text-color-secondry);
    background-color: rgba(80, 158, 227, 0.10);
    outline: none;
  }

  .value.active::before,
  .value:focus::before, {
    opacity: 1;
  }

  .value svg {
    width: 15px;
  }
`;

export default SelectorHistory;
