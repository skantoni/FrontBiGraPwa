import React from 'react';
import styled from 'styled-components';

const InputGpt = () => {
  return (
    <StyledWrapper>
      <div className="messageBox">
        <div className="fileUploadWrapper">
          <label htmlFor="file">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 337 337">
              <circle strokeWidth={20} stroke="#6c6c6c" fill="none" r="158.5" cy="168.5" cx="168.5" />
              <path strokeLinecap="round" strokeWidth={25} stroke="#6c6c6c" d="M167.759 79V259" />
              <path strokeLinecap="round" strokeWidth={25} stroke="#6c6c6c" d="M79 167.138H259" />
            </svg>
            <span className="tooltip">Fazer consulta</span>
          </label>
          <input type="file" id="file" name="file" />
        </div>
        <input required placeholder="Fazer consulta..." type="text" id="messageInput" />
        <button id="sendButton">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 664 663">
            <path fill="none" d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888" />
            <path strokeLinejoin="round" strokeLinecap="round" strokeWidth="33.67" stroke="#6c6c6c" d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888" />
          </svg>
        </button>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 12px;

  .messageBox {
    width: 100%;
    max-width: 800px;
    height: 48px;
    display: flex;
    align-items: center;
    background-color: #509ee33a;
    padding: 0 12px;
    border-radius: 12px;
    color: var(--text-color-primary);
  }

  .fileUploadWrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 8px;
    position: relative;
  }
  #file {
    display: none;
  }
  .fileUploadWrapper label {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .fileUploadWrapper label svg {
    height: 20px;
    width: 20px;
  }
  .fileUploadWrapper label:hover svg path,
  .fileUploadWrapper label:hover svg circle {
    stroke: #fff;
    fill: var(--text-color-primary);
  }
  .tooltip {
    position: absolute;
    top: -40px;
    display: none;
    opacity: 0;
    color: var(--text-color-primary);
    font-size: 10px;
    white-space: nowrap;
    background-color: #fff;
    padding: 6px 10px;
    border: 1px solid var(--text-color-primary);
    border-radius: 5px;
    transition: all 0.3s;
  }
  .fileUploadWrapper label:hover .tooltip {
    display: block;
    opacity: 1;
  }

  #messageInput {
    flex: 1;
    height: 100%;
    background-color: transparent;
    outline: none;
    border: none;
    padding: 0 10px;
    color: var(--text-color-primary);
    font-size: 15px;
  }

  #sendButton {
    background-color: transparent;
    outline: none;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  #sendButton svg {
    height: 20px;
    width: 20px;
    transition: all 0.3s;
  }
  #sendButton:hover svg path {
    fill: var(--text-color-primary);
    stroke: white;
  }

  @media (max-width: 600px) {
    .messageBox {
      height: 44px;
      padding: 0 8px;
      border-radius: 8px;
    }
    #messageInput {
      font-size: 14px;
    }
    .fileUploadWrapper label svg,
    #sendButton svg {
      height: 18px;
      width: 18px;
    }
  }
`;

export default InputGpt;
