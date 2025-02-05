import React, { useState, useEffect } from 'react';
import './AssetList.css';
import { mockAssets } from './mockData';

function AssetList() {
    const [assets, setAssets] = useState([]);
    const [activeTab, setActiveTab] = useState('All')
    const tabList = ['All','Main', 'Innovation', 'Assessment', 'Delisted', 'Dividend']
    const [searchTerm, setSearchTerm] = useState('');
    const [hideSmallBalances, setHideSmallBalances] = useState(false)

    useEffect(() => {
        // Replace with your actual API call
        setAssets(mockAssets)

    }, []);

    const handleAction = (action, asset) => {
        // Placeholder for handling actions
        alert(`${action} action for ${asset.name}`)
    };

    const filteredAssets = assets.filter(asset => {
        return asset.name.toLowerCase().includes(searchTerm.toLowerCase())
    }).filter((asset) => {
        if (hideSmallBalances) return asset.total !== 0;
        return true;
    }).filter((asset) => {
        if (activeTab === "All") return true;
        return asset.category === activeTab
    })


    return (
        <div className="asset-list-container">
            <div className="assets-header">
                <div className="tab-bar">
                    {tabList.map((tab) => (
                        <div onClick={()=> setActiveTab(tab)} key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`}>{tab}</div>
                    ))}
                </div>
                <div className="search-tools">
                    <input type="text"
                           placeholder="Search"
                           value={searchTerm}
                           onChange={(e)=> setSearchTerm(e.target.value)}
                    />
                    <input type="checkbox"
                           id="hideSmallBalances"
                           checked={hideSmallBalances}
                           onChange={() => setHideSmallBalances(!hideSmallBalances)}
                    />
                    <label htmlFor="hideSmallBalances">Hide Small Balances</label>
                    <button>Simplified List</button>
                    <button>Convert small balances to MX</button>
                </div>
            </div>
            <table className="assets-table">
                <thead>
                <tr>
                    <th>Crypto</th>
                    <th>Total</th>
                    <th>Available Balance</th>
                    <th>Frozen Balance</th>
                    <th>USDT Valuation</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {filteredAssets.map((asset) => (
                    <tr key={asset.id}>
                        <td><div className="crypto-item"><img src={asset.logo} alt={asset.name} />  {asset.name}</div></td>
                        <td>{asset.total} ≈ {asset.totalUsd} USD</td>
                        <td>{asset.availableBalance} ≈ {asset.availableBalanceUsd} USD</td>
                        <td>{asset.frozenBalance} ≈ {asset.frozenBalanceUsd} USD</td>
                        <td>{asset.usdtValuation}</td>
                        <td>
                            <button onClick={()=> handleAction('Earn', asset)}>Earn</button>
                            <button onClick={()=> handleAction('Deposit', asset)}>Deposit</button>
                            <button onClick={()=> handleAction('Withdraw', asset)}>Withdraw</button>
                            <button onClick={()=> handleAction('Convert', asset)}>Convert</button>
                            <button onClick={()=> handleAction('Trade', asset)}>Trade</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default AssetList;