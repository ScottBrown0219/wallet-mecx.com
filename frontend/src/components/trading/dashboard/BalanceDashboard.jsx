import React from 'react';
import TransferModal from '../../common/Modal/TransferModal';
import DepositModal from '../../common/Modal/DepositModal';
import { useState } from 'react';
import {
  AssetBalances,
  FuturesUSDTBalance,
  FuturesValueBalance,
  SpotUSDTBalance,
  SpotValueBalance,
  TotalUSDTBalance,
  TotalValueBalance
} from '../../common/Balances/Balances';

const BalanceDashboard = () => {

  return (
    <div style={{ marginTop: "30px", padding: '0 30px',  }}>
      
      {/* Total Portfolio Section */}
      <div style={{marginBottom: '10px'}}>
        <h2>Total Portfolio</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: '10px', }}>
          <TotalUSDTBalance />
          <TotalValueBalance />
        </div>
      </div>

      {/* Futures Section */}
      <div >
        <h2>Futures Account</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: '10px', }} >
          <FuturesUSDTBalance />
          <FuturesValueBalance />
        </div>
      </div>

      {/* Spot Section */}
      <div>
        <h2>Spot Account</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: '10px', }}>
          <SpotUSDTBalance />
          <SpotValueBalance />
          <AssetBalances />
        </div>
      </div>
    </div>
  
  );
};

export default BalanceDashboard;