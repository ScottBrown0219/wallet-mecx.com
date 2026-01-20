import React, { useState, useEffect } from "react";
import "./BalanceDisplay.css";
import "../spotdisplay/EstimatedBalance.css";

function BalanceDisplay() {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    // Mock API call (replace with your actual API call)
    fetch("/api/balance")
      .then((response) => response.json())
      .then((data) => {
        setBalance(data.balance);
      });
  }, []);

  return (
    <div className="balance-display">
      <div className="balance-header">
      <div className="estimated-balance-header">
          <div className="balance-estimated">
            <span>Estimated Balance</span>
            <svg
              class="sc-eqUAAy cMqsAc eye mx-icon"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-icon="EyeOutlined"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M15.7334 12.0001C15.7334 14.0619 14.0619 15.7334 12.0001 15.7334C9.93819 15.7334 8.26672 14.0619 8.26672 12.0001C8.26672 9.93819 9.93819 8.26672 12.0001 8.26672C14.0619 8.26672 15.7334 9.93819 15.7334 12.0001ZM14.2657 12.0001C14.2657 13.2513 13.2513 14.2657 12.0001 14.2657C10.7488 14.2657 9.73442 13.2513 9.73442 12.0001C9.73442 10.7488 10.7488 9.73442 12.0001 9.73442C13.2513 9.73442 14.2657 10.7488 14.2657 12.0001Z"
              ></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12 4.80005C16.602 4.80005 20.4968 7.82788 21.8009 12.0001C20.4968 16.1722 16.602 19.2 12.0001 19.2C7.3981 19.2 3.50334 16.1722 2.19922 12C3.50334 7.82786 7.3981 4.80005 12 4.80005ZM12.0001 17.7334C8.22035 17.7334 4.99392 15.3495 3.7487 12C4.99392 8.65061 8.22036 6.26672 12 6.26672C15.7797 6.26672 19.0062 8.65062 20.2514 12.0001C19.0062 15.3495 15.7797 17.7334 12.0001 17.7334Z"
              ></path>
            </svg>
          </div>
        </div>
        <div className="balance-amount">
          <span className="amount">{balance}</span>
          <span className="currency"> USDT</span>
          <span className="arrow-down">▼</span>
        </div>
        <div className="balance-value">≈ 0.00 USD</div>
      </div>
      <div className="action-button-container">
        <div className="rightbtn">
          <div className="rightbtn-shape_1">
            <svg
              class="sc-eqUAAy cMqsAc mx-icon"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-icon="DepoitOutlined"
            >
              <path d="M12.7673 2.73462V13.3398L14.9662 11.1409L16.0033 12.178L12.5749 15.6064C12.2632 15.918 11.758 15.918 11.4464 15.6064L8.01797 12.178L9.05506 11.1409L11.3007 13.3865V2.73462L12.7673 2.73462Z"></path>
              <path d="M5.73415 5.11635C3.89021 6.81447 2.73328 9.25439 2.73328 11.9638C2.73328 17.0945 6.87989 21.2578 11.9999 21.2578C17.12 21.2578 21.2666 17.0945 21.2666 11.9638C21.2666 9.25439 20.1097 6.81447 18.2657 5.11635L17.2722 6.19522C18.8266 7.62675 19.7999 9.68044 19.7999 11.9638C19.7999 16.2889 16.3056 19.7911 11.9999 19.7911C7.69433 19.7911 4.19994 16.2889 4.19994 11.9638C4.19994 9.68044 5.17325 7.62675 6.7277 6.19522L5.73415 5.11635Z"></path>
            </svg>
          </div>
          <span className="rightbtn-text">Deposit</span>
        </div>
        <div className="rightbtn">
          <div className="rightbtn-shape">
            <svg
              class="sc-eqUAAy cMqsAc mx-icon"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-icon="WithdrawOutlined"
            >
              <path d="M9.05506 7.12719L11.3007 4.88158V15.5335H12.7673V4.92834L14.9662 7.12719L16.0033 6.0901L12.5749 2.6617C12.2632 2.35007 11.758 2.35007 11.4464 2.6617L8.01797 6.0901L9.05506 7.12719Z"></path>
              <path d="M2.73328 11.9633C2.73328 9.5684 3.63723 7.38403 5.12059 5.73642L6.15934 6.77517C4.93969 8.15662 4.19994 9.9727 4.19994 11.9633C4.19994 16.2885 7.69433 19.7907 11.9999 19.7907C16.3056 19.7907 19.7999 16.2885 19.7999 11.9633C19.7999 9.94619 19.0404 8.10828 17.7916 6.7202L18.8298 5.68192C20.3425 7.33571 21.2666 9.54189 21.2666 11.9633C21.2666 17.0941 17.12 21.2573 11.9999 21.2573C6.87989 21.2573 2.73328 17.0941 2.73328 11.9633Z"></path>
            </svg>
          </div>
          <span className="rightbtn-text">Withdraw</span>
        </div>
        <div className="rightbtn">
          <div className="rightbtn-shape">
            <svg
              class="sc-eqUAAy cMqsAc mx-icon"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-icon="TransferOutlined"
            >
              <path d="M21.2466 9.79992L17.0261 9.8039V9.80004H2.66663V8.33337H17.0263L17.0266 5.44275L21.2466 9.79992Z"></path>
              <path d="M7.08687 15.6664H21.3333V14.1997H4.79993V14.2018L2.86658 14.2036L7.08652 18.5608L7.08687 15.6664Z"></path>
            </svg>
          </div>
          <span className="rightbtn-text">Transfer</span>
        </div>
        <div className="rightbtn">
          <div className="rightbtn-shape">
            <svg
              class="sc-eqUAAy cMqsAc mx-icon"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-icon="MoreOutlined"
            >
              <path d="M5.19999 12C5.19999 12.7363 4.60304 13.3333 3.86666 13.3333C3.13028 13.3333 2.53333 12.7363 2.53333 12C2.53333 11.2636 3.13028 10.6666 3.86666 10.6666C4.60304 10.6666 5.19999 11.2636 5.19999 12Z"></path>
              <path d="M13.3333 12C13.3333 12.7363 12.7363 13.3333 12 13.3333C11.2636 13.3333 10.6666 12.7363 10.6666 12C10.6666 11.2636 11.2636 10.6666 12 10.6666C12.7363 10.6666 13.3333 11.2636 13.3333 12Z"></path>
              <path d="M20.1334 13.3333C20.8698 13.3333 21.4667 12.7363 21.4667 12C21.4667 11.2636 20.8698 10.6666 20.1334 10.6666C19.397 10.6666 18.8 11.2636 18.8 12C18.8 12.7363 19.397 13.3333 20.1334 13.3333Z"></path>
            </svg>
          </div>
          <span className="rightbtn-text">More</span>
        </div>
      </div>
    </div>
  );
}

export default BalanceDisplay;
