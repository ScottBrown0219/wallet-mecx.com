// FuturesFees.jsx
import React from 'react';
import './FuturesFees.css';

const FuturesFees = () => {
    return (
        <div className="futures-trading-fees-container">
            <div className="futures-trading-fees-header">
                <div className="futures-trading-fees-label">
                    <div className='' >
                        Futures Trading Fees
                    </div>

                </div>

                <div className=''>
                    <span className="details tooltip-text">Details</span>
                </div>

            </div>
            <div className="futures-fees-details">
                <div className="futures-fee">
                    <div className='maker'>
                        <span className="icon"></span>
                        <span>Maker Fee:</span>
                        <span className="value">0.1%</span>
                    </div>
                    <div className='taker' >
                        <span className="icon"></span>
                        <span>Taker Fee:</span>
                        <span className="value">0.05%</span>
                    </div>
                </div>
                <div className='futuretaker-fee'>
                    <div className='maker-fee'>Pay with MX to enjoy 20% off trading fees </div>
                    <div className='maker-fee'>Available MX: 0.00000000</div>
                </div>
            </div>
        </div>
    );
};

export default FuturesFees;