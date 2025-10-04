import styled from 'styled-components';

function BottomSideBar() {
    return (
        <StyledWrapper>
            <div className="BottomSideBar">
                <div className="separate">
                    <div className="icon">
                        <i class="bi bi-person-circle"></i>
                    </div>
                    <div className="userInfo">
                        <p className="userName">John Doe</p>
                        <p className="userEmail">rcs@gmail.com</p>
                    </div>
                </div>
                <div className="status">
                    <span><output></output>online</span>
                </div>
            </div>
            
        </StyledWrapper>
    )
}

const StyledWrapper = styled.div`
    .BottomSideBar {
        position: fixed;
        bottom: 0px;
        width: 89%;
        height: auto;
        margin-top: 5px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--text-color-primary);
        padding: 10px 5px 8px 5px;
        cursor: pointer;
        transition: 0.4s;
        border-top: var(--border);
        border-radius: 0 0 4px 4px;
        background-color: var(--text-color-white);
        z-index: 9999999;
    }
    .BottomSideBar .separate {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .BottomSideBar:hover {
        color: var(--text-color-secondry);
        transition: 0.4s;
    }
    .icon {
        margin-right: 10px;
        font-size: 20px;
    }
    .userInfo {
        max-width: 120px; /* ajuste conforme o espaço desejado */
        display: flex;
        flex-direction: column;
    }
    .userInfo .userName,
    .userInfo .userEmail {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        display: block;
    }
    .userInfo .userName {
        font-size: 14px;
        margin-bottom: -4px;
    }
    .userInfo .userEmail {
        font-size: 12px;
    }
    .status {
        font-size: 12px;
        color: var(--default-green);
    }
`;

export default BottomSideBar;