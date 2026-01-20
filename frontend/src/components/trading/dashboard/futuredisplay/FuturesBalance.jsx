// FuturesBalance.jsx
import React from "react";
import "../spotdisplay/EstimatedBalance.css";
import "../overviewdisplay/BalanceDisplay.css";

const FuturesBalance = () => {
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
          <span className="rightbtn-text">
            <p>Futures</p> Statement
          </span>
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
              data-icon="HistoryOutlined"
            >
              <path d="M8.2666 10.7333V9.2666H15.7333V10.7333H8.2666Z"></path>
              <path d="M8.2666 13V14.4667H13.5999V13H8.2666Z"></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.06204 2.53333C4.96885 2.53333 4.08264 3.41953 4.08264 4.51272V19.4873C4.08264 20.5805 4.96885 21.4667 6.06204 21.4667H17.9384C19.0316 21.4667 19.9178 20.5805 19.9178 19.4873V7.77727C19.9178 7.58809 19.8426 7.40666 19.7089 7.27289L15.1782 2.74224C15.0445 2.60848 14.863 2.53333 14.6739 2.53333H6.06204ZM6.06204 3.99999C5.77886 3.99999 5.54931 4.22955 5.54931 4.51272V19.4873C5.54931 19.7704 5.77887 20 6.06204 20H17.9384C18.2216 20 18.4511 19.7704 18.4511 19.4873V8.08932L14.3618 3.99999H6.06204Z"
              ></path>
            </svg>
          </div>
          <span className="rightbtn-text">Funding History</span>
        </div>
      </div>
    </div>
  );
};

export default FuturesBalance;
