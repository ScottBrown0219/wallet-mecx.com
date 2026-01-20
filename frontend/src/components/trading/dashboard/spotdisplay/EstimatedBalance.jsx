// EstimatedBalance.jsx
import React from "react";
import "./EstimatedBalance.css";
import "../overviewdisplay/BalanceDisplay.css";

const EstimatedBalance = () => {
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
          <span className="amount">0</span>
          <span className="currency"> USDT</span>
          <span className="arrow-down">▼</span>
        </div>
        <div className="balance-value">≈ 0.00 USD</div>
        <div className="pnl">
          <span className="pnl-label">Today's PNL: </span>
          <span className="pnl-value">0.00 USD (0.00%)</span>
          <span className="arrow-right"></span>
        </div>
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
              data-icon="StatementOutlined"
            >
              <path d="M13.3406 6.68469H12.0502V7.32994C10.9708 7.53224 10.0828 8.23803 10.0828 9.40052C10.0828 9.98598 10.3023 10.423 10.6422 10.7392C10.9787 11.0522 11.4276 11.2417 11.882 11.3494L13.0863 11.6297C13.466 11.7184 13.7301 11.8295 13.8982 11.9714C14.0599 12.1079 14.1388 12.2777 14.1388 12.5082C14.1388 12.797 14.0124 13.0301 13.7773 13.1951C13.5383 13.363 13.1809 13.4638 12.7214 13.4638C11.7146 13.4638 11.2273 12.9825 11.173 12.4612L11.1623 12.3579H9.88135L9.88471 12.4765C9.89742 12.9255 10.0524 13.4197 10.4204 13.8215C10.7739 14.2074 11.3159 14.4995 12.0939 14.5905V15.4487H13.3844V14.5576C13.9704 14.4554 14.4744 14.2289 14.839 13.8819C15.2258 13.5136 15.4487 13.0156 15.4487 12.4081C15.4487 11.8001 15.2399 11.3575 14.8818 11.0367C14.5288 10.7206 14.0398 10.5309 13.493 10.4041L12.2994 10.124L12.2984 10.1237C11.9763 10.0513 11.7505 9.94046 11.6067 9.8046C11.4661 9.67178 11.3978 9.50969 11.3978 9.31545C11.3978 9.0331 11.5243 8.81367 11.7473 8.66048C11.9165 8.54421 12.1439 8.46486 12.4163 8.43196C12.5094 8.42071 12.6078 8.4149 12.711 8.4149C13.1689 8.4149 13.5015 8.53127 13.7241 8.70616C13.9457 8.88026 14.0667 9.11864 14.0924 9.38174L14.1026 9.48583H15.3676L15.3652 9.36815C15.3416 8.20866 14.4328 7.50657 13.3406 7.31965V6.68469Z"></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M4.86662 2.40002C3.39386 2.40002 2.19995 3.59393 2.19995 5.06669V6.93336H5.2666V19.4667C5.2666 20.4976 6.10234 21.3334 7.13327 21.3334L19.1333 21.3334C20.5613 21.3334 21.7272 20.2109 21.7967 18.8C21.7988 18.7559 21.7999 18.7114 21.7999 18.6667V17.3334H19.9333V4.26669C19.9333 3.23576 19.0975 2.40002 18.0666 2.40002H4.86662ZM5.2666 3.86669V5.46669H3.66662V5.06669C3.66662 4.40395 4.20388 3.86669 4.86662 3.86669H5.2666ZM6.73328 3.86669H18.0666C18.2875 3.86669 18.4666 4.04578 18.4666 4.26669V17.3334H9.79993L9.79993 18.3397C9.79653 19.1813 9.11507 19.863 8.27352 19.8667H8.2597C7.41604 19.863 6.73328 19.1779 6.73328 18.3334L6.73328 3.86669ZM11.2666 18.8H20.3259C20.2596 19.4 19.7509 19.8667 19.1333 19.8667H11.2666V18.8Z"
              ></path>
              <path d="M19.7999 21.3334L19.9333 21.3334V21.3301C19.8891 21.3323 19.8446 21.3334 19.7999 21.3334Z"></path>
            </svg>
          </div>
          <span className="rightbtn-text">Spot Statement</span>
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
};

export default EstimatedBalance;
