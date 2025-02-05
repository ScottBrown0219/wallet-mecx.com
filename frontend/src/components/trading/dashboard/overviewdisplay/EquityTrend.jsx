import React from 'react';
import './EquityTrend.css'

function EquityTrend() {
    return (
      <div className="equity-trend-container">
          <h2>Equity Trend</h2>

          <div className='no-data'>
              <img src="https://images.mocortech.com/no-data-dark.svg" alt="no data" />
                <span>No data</span>
          </div>
      </div>
    );
  }

export default EquityTrend;