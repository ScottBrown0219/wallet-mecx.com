// FuturesFees.jsx
import React from "react";
// import "./FuturesFees.css";
import "../spotdisplay/SpotTradingFees.css";
const FuturesFees = () => {
  return (
    <div className="spot-trading-fees-container">
      <div className="spot-trading-fees-header">
        <span className="spot-trading-fees-label">Future Trading Fees</span>
        <span className="info-icon">ⓘ</span>
        <span className="details">Details</span>
      </div>
      <div className="fees-details">
        <div className="maker-fee">
          <div className="maker-fee-icon">
            <span className="icon">
              <svg
                class="sc-eqUAAy cMqsAc mx-icon"
                focusable="false"
                width="1em"
                height="1em"
                fill="currentColor"
                aria-hidden="true"
                viewBox="0 0 24 24"
                data-icon="MakerOutlined"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M6 2.00024C4.34315 2.00024 3 3.34339 3 5.00024V19.0002C3 20.6571 4.34315 22.0002 6 22.0002H14.5C15.7361 22.0002 16.4416 20.5891 15.7 19.6002L13.3 16.4002C12.9686 15.9584 12.3418 15.8689 11.9 16.2002C11.4582 16.5316 11.3686 17.1584 11.7 17.6002L13.5 20.0002H6C5.44772 20.0002 5 19.5525 5 19.0002V5.00024C5 4.44796 5.44772 4.00024 6 4.00024H18C18.5523 4.00024 19 4.44796 19 5.00024V16.5002C19 17.0525 19.4477 17.5002 20 17.5002C20.5523 17.5002 21 17.0525 21 16.5002V5.00024C21 3.34339 19.6569 2.00024 18 2.00024H6Z"
                ></path>
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M8 9.00024C7.44772 9.00024 7 9.44796 7 10.0002C7 10.5525 7.44772 11.0002 8 11.0002H16C16.5523 11.0002 17 10.5525 17 10.0002C17 9.44796 16.5523 9.00024 16 9.00024H8Z"
                ></path>
              </svg>
            </span>
          </div>
          <span>Maker Fee:</span>
          <span className="value">0%</span>
        </div>
        <div className="taker-fee">
          <div className="taker-fee-icon">
            <span className="icon">
              <svg
                class="sc-eqUAAy cMqsAc mx-icon"
                focusable="false"
                width="1em"
                height="1em"
                fill="currentColor"
                aria-hidden="true"
                viewBox="0 0 24 24"
                data-icon="TakerOutlined"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M6.00006 2.00024C4.34321 2.00024 3.00006 3.34339 3.00006 5.00024V16.5002C3.00006 17.0525 3.44778 17.5002 4.00006 17.5002C4.55235 17.5002 5.00006 17.0525 5.00006 16.5002V5.00024C5.00006 4.44796 5.44778 4.00024 6.00006 4.00024H18.0001C18.5523 4.00024 19.0001 4.44796 19.0001 5.00024V19.0002C19.0001 19.5525 18.5523 20.0002 18.0001 20.0002H10.2269L12.7475 17.1646C13.1144 16.7518 13.0772 16.1198 12.6644 15.7528C12.2516 15.3859 11.6196 15.4231 11.2527 15.8359L7.99237 19.5037C7.1325 20.4711 7.81921 22.0002 9.11348 22.0002H18.0001C19.6569 22.0002 21.0001 20.6571 21.0001 19.0002V5.00024C21.0001 3.34339 19.6569 2.00024 18.0001 2.00024H6.00006Z"
                ></path>
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M8.00006 9.00024C7.44778 9.00024 7.00006 9.44796 7.00006 10.0002C7.00006 10.5525 7.44778 11.0002 8.00006 11.0002H16.0001C16.5523 11.0002 17.0001 10.5525 17.0001 10.0002C17.0001 9.44796 16.5523 9.00024 16.0001 9.00024H8.00006Z"
                ></path>
              </svg>
            </span>
          </div>
          <span>Taker Fee:</span>
          <span className="value">0.05%</span>
        </div>
        <div className='maker-fee'>Pay with MX to enjoy 20% off trading fees </div>
        <div className='maker-fee'>Available MX: 0.00000000</div>
      </div>
      {/* <div className="futures-fees-details">
                <div className="futures-fee">
                    <span className="icon">G</span>
                    <span>Maker Fee:</span>
                    <span className="value">0.1%</span>
                    <div>//</div>
                    <span className="icon">日</span>
                    <span>Taker Fee:</span>
                    <span className="value">0.05%</span>
                </div>
                <div className='taker-fee'>
                    <div className='maker-fee'>Pay with MX to enjoy 20% off trading fees </div>
                    <div className='maker-fee'>Available MX: 0.00000000</div>
                </div>
            </div> */}
    </div>
  );
};

export default FuturesFees;
