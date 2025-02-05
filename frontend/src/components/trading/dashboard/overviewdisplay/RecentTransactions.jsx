import React from 'react';
import './RecentTransactions.css';

function RecentTransactions() {
  return (
    <div className="recent-transactions-container">
      <div className="header">
        <h2>Recent Transactions</h2>
        <a className='view'>View All </a>
      </div>
      <div className='transaction-content'>
          <button className='lowest-btn' >Lowest Withdrawal Fees Globally</button>
          <div className='no-data'>
              <img src="https://images.mocortech.com/no-data-dark.svg" alt="no data" />
                <span>No data</span>
          </div>
      </div>
    </div>
  );
}

export default RecentTransactions;