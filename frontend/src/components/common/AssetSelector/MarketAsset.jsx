import React, { memo, useEffect, useRef, useState } from "react";
import "./styles.css";
import { useNavigate } from 'react-router-dom'

const MarketAssetSelector = ({
    type,
    selectedAsset = "BTC",
    onAssetSelect,
    currentPrices = [],
    dropdownId,
    optionsId,
    activeTab,
    setActiveTab,
}) => {
    const [isOpen, setIsOpen] = useState(true);
    const [isOpenComp, setIsOpenComp] = useState(false);
    const selectedAssetRef = useRef(null);
    const  navigate = useNavigate()

    const formatPrice = (price) => new Intl.NumberFormat("en-US").format(price || 0);
    const formatPercent = (percent) => ((percent || 0) * 100).toFixed(2);

    useEffect(() => {
        function changeImg(e) { e.target.src = "/icon/default.png"; }
        selectedAssetRef.current?.addEventListener("error", changeImg, { once: true });
        return () => { selectedAssetRef.current?.removeEventListener("error", changeImg);
        };
    }, [selectedAssetRef]);

    const renderSelectedAssetMobile = () => {
        const asset = selectedAsset || "BTC";
        const price = currentPrices.find((p) => p?.assetType === asset);

        return (
            <div className="selected-asset-default">
                <span className="crypto-icon-small">
                    <img id="selected-asset-img" src={`/icon/${asset.toLowerCase()}.png`} alt={asset} onError={(e) => { e.target.src = "/icon/default.png"; }} />
                </span>
                <span className="money-type">{asset}_USDT</span>
                {price && (
                    <>
                        <span className={`money-value`}>{formatPrice(price.price)}</span>
                        <span className={price.percent >= 0 ? "percent-plus" : "percent-minus"}> {formatPercent(price.percent)}% </span>
                    </>
                )}
            </div>
        );
    };


    const renderSelectedAsset = () => {
		const asset = selectedAsset || "BTC";
		if (!Array.isArray(currentPrices)) return null;
		const price = currentPrices.find((p) => p?.assetType === asset);
		if (!price) {
			return (
				<div className="selected-asset-default" style={{ backgroundColor: '#000' }}>
					<span className="crypto-icon-small">
						<img id="selected-asset-img" src={`/icon/${asset.toLowerCase()}.png`} style={{ width: "48px", height: "48px" }} alt={asset} onError={(e) => { e.target.onerror = null; e.target.src = "/icon/default.png"; }} />
					</span>
					<span className="money-type">{asset}_USDT</span>
				</div>
			);
		}
		const percentClass = (price.percent || 0) >= 0 ? "percent-plus" : "percent-minus";
		return (
			<div className="selected-asset" style={{ paddingLeft: "10px", paddingRight: "50px" }}>
				<span className="crypto-icon-small">
					<img id="selected-asset-img" src={`/icon/${asset.toLowerCase()}.png`} style={{ width: "48px", height: "48px",}} alt={asset} ref={selectedAssetRef} />
				</span>
				<span className="money-type" style={{ marginLeft: "5px" }}>
					{asset}&nbsp;&nbsp;
				</span>
				<span className="money-value">{formatPrice(price.price)}</span>
				<span className={percentClass}>{formatPercent(price.percent)}%</span>
				<div style={{ paddingLeft: "15px" }}>
					<div style={{ textWrap: "nowrap" }}>24h High</div>
					<div className="money-value">{formatPrice(price.high24Price)}</div>
				</div>
				<div>
					<div style={{ textWrap: "nowrap" }}>24h Low</div>
					<div className="money-value">{formatPrice(price.low24Price)}</div>
				</div>
				<div>
					<div style={{ textWrap: "nowrap" }}>24h Volume</div>
					<div className="money-value">{formatPrice(price.volume24)}</div>
				</div>
				<div>
					<div style={{ textWrap: "nowrap" }}>24h Amount</div>
					<div className="money-value">{formatPrice(price.amount24)}</div>
				</div>
			</div>
		);
	};


    const renderAssetOption = (asset, price) => {
        const percentClass = price.percent >= 0 ? "percent-plus" : "percent-minus";
        return (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5%", }}  key={asset} onClick={() => handleSelect(asset)} >
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", }} >
                    <span className="crypto-icon-small">
                        <img src={`/icon/${asset.toLowerCase()}.png`} alt={asset} onError={(e) => { e.target.src = "/icon/default.png"; }} />
                    </span>
                    <span className="money-type">{asset}_USDT</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", }} >
                    <span className="money-value">{formatPrice(price.price)}</span>
                    <span className={percentClass}>{formatPercent(price.percent)}%</span>
                </div>
            </div>
        );
    };

    const renderAssetOptionComp = (asset, price) => {
        if (!price) return null;
        const percentClass = (price.percent || 0) >= 0 ? "percent-plus" : "percent-minus";
        return (
            <tr onClick={() => handleSelectComp(asset)} style={{ cursor: 'pointer' }} >
                <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                            src={`/icon/${asset.toLowerCase()}.png`} style={{ width: "48px", height: "48px" }} alt={asset} ref={selectedAssetRef}
                            onError={(e) => { e.target.src = "/icon/default.png"; }}
                        />
                        <span>{asset}</span>
                    </div>
                </td>
                <td >{formatPrice(price.price)}</td>
                <td className={percentClass}>{formatPercent(price.percent)}%</td>
                <td>{formatPrice(price.high24Price)}</td>
                <td>{formatPrice(price.low24Price)}</td>
                <td>{formatPrice(price.volume24)}</td>
                <td>{formatPrice(price.amount24)}</td>
            </tr>
        );
    };
    
    const handleSelectComp = (assetType) => {
        onAssetSelect(assetType);
       navigate(`/${activeTab}`)
    };

    const handleSelect = (assetType) => {
        onAssetSelect(assetType);
        setIsOpen(false);
    };

    const toggleDropdown = () => {
		setIsOpenComp(!isOpenComp);
	};

    return (
        <div className="custom-dropdown">
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }}> 
                {isOpen && ( <div style={{ width: '80vw', }}>
                
                    <button style={{fontSize: '25px',}} className={`tab-buttonsComp ${activeTab === "spot" ? "active" : ""}`} onClick={() => { setActiveTab("spot"); }} >
                        Spot
                    </button>
                    <button style={{fontSize: '25px',}} className={`tab-buttonsComp ${activeTab === "futures" ? "active" : ""}`} onClick={() => { setActiveTab("futures"); }} >
                        Futures
                    </button>
  
                    <div className="compDropDown" id={optionsId}>
                        <table style={{ width: '100%', textAlign: 'center', borderCollapse: 'separate', borderSpacing: '20px',  }} >
                            <thead>
                                <tr style={{ fontSize: '15px' }}>
                                    <th>Asset</th>
                                    <th>Price</th>
                                    <th>Change (%)</th>
                                    <th>24h High</th>
                                    <th>24h Low</th>
                                    <th>24h Volume</th>
                                    <th>24h Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.isArray(currentPrices) && currentPrices .filter((price) => price.assetType !== selectedAsset) .map((price) => renderAssetOptionComp(price.assetType, price))}
                            </tbody>
                        </table>
                    </div>
                </div>)}
        </div>

        <div className="custom-dropdown-selectedMobile" id={dropdownId} onClick={() => setIsOpen(!isOpen)} > {renderSelectedAssetMobile()}</div>  
        {isOpen && (
            <div className="custom-dropdown-optionsMob" id={optionsId}>
                <div  style={{ marginBottom: "5%" }}>
                    <button
                        className={`tab-buttons ${activeTab === "spot" ? "active" : ""}`}
                        onClick={() => { setActiveTab("spot"); }} >
                        Spot
                    </button>
                    <button
                        className={`tab-buttons ${activeTab === "futures" ? "active" : ""}`}
                        onClick={() => { setActiveTab("futures"); }} >
                        Futures
                    </button>
                </div>
                <div style={{ height: "78vh",  overflowY: "auto", overflowX: "hidden"  }}>
                    {Array.isArray(currentPrices) && currentPrices .filter((price) => price.assetType !== selectedAsset) .map((price) => renderAssetOption(price.assetType, price))}
                </div>
            </div>
        )}
        </div>
    );
};

export default memo(MarketAssetSelector);
