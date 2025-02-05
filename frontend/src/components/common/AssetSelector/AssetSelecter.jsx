import React, { memo, useEffect, useRef, useState } from "react";
import "./styles.css";
import { FaAngleDown } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

const AssetSelector = ({ type, selectedAsset = "BTC", onAssetSelect, currentPrices = [], dropdownId, optionsId }) => {
	const [isOpen, setIsOpen] = useState(false);
	const [isOpenMob, setIsOpenMob] = useState(false);
	const selectedAssetRef = useRef(null);

	const formatPrice = (price) => new Intl.NumberFormat("en-US").format(price || 0);

	const formatPercent = (percent) => ((percent || 0) * 100).toFixed(2);

	useEffect(() => {
		function changeImg(e) {
			e.target.src = "/icon/default.png";
		}
		selectedAssetRef.current?.addEventListener("error", changeImg, { once: true });
		const refCopy = selectedAssetRef.current;
		const assetImages = document.getElementsByClassName("asset-option-img");
		for (let i = 0; i < assetImages.length; i++) {
			assetImages[i].addEventListener("error", changeImg, { once: true });
		}
		return () => {
			refCopy?.removeEventListener("error", changeImg);
			for (let i = 0; i < assetImages.length; i++) {
				assetImages[i].removeEventListener("error", changeImg);
			}
		};
	}, [selectedAssetRef]);

	const renderSelectedAsset = () => {
		const asset = selectedAsset || "BTC";
		if (!Array.isArray(currentPrices)) return null;
		const price = currentPrices.find((p) => p?.assetType === asset);
		if (!price) {
			return (
				<div className="selected-asset-default" style={{
					backgroundColor: '#000'
				}}>
					<span className="crypto-icon-small">
						<img
							id="selected-asset-img"
							src={`/icon/${asset.toLowerCase()}.png`}
							style={{ width: "48px", height: "48px" }}
							alt={asset}
							onError={(e) => {
								e.target.onerror = null;
								e.target.src = "/icon/default.png";
							}}
						/>
					</span>
					<span className="money-type">{asset}_USDT</span>
				</div>
			);
		}
		const percentClass = (price.percent || 0) >= 0 ? "percent-plus" : "percent-minus";
		return (
			<div className="selected-asset" style={{ paddingLeft: "10px", paddingRight: "50px" }}>
				<span className="crypto-icon-small">
					<img
						id="selected-asset-img"
						src={`/icon/${asset.toLowerCase()}.png`}
						style={{ width: "48px", height: "48px",}}
						alt={asset}
						ref={selectedAssetRef}
					/>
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


	const renderSelectedAssetMobile = () => {
		const asset = selectedAsset || "BTC";
		if (!Array.isArray(currentPrices)) return null;
		const price = currentPrices.find((p) => p?.assetType === asset);
		if (!price) {
			return (
				<div className="selected-asset-default" style={{
					backgroundColor: '#000'
				}}>
					<span className="crypto-icon-small">
						<img
							id="selected-asset-img"
							src={`/icon/${asset.toLowerCase()}.png`}
							style={{ width: "48px", height: "48px" }}
							alt={asset}
							onError={(e) => {
								e.target.onerror = null;
								e.target.src = "/icon/default.png";
							}}
						/>
					</span>
					<span className="money-type">{asset}_USDT</span>
				</div>
			);
		}
		const percentClass = (price.percent || 0) >= 0 ? "percent-plus" : "percent-minus";
		return (
			<div  style={{ paddingLeft: "10px", paddingRight: "50px", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'start', }}>
				<div style={{ width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
				<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
				<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
				<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
				<span style={{ marginLeft: "5px",  color: 'white', fontSize: '15px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
					{asset}&nbsp;&nbsp;<FaAngleDown /> <span className={percentClass}>{formatPercent(price.percent)}%</span>
				</span>
				</div>
					<span className="money-value" style={{ fontSize: '20px' }}>{formatPrice(price.price)}</span>
				</div>
				<div  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", padding: "15px", fontSize: '10px' }} >
				<div style={{ paddingLeft: "15px", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
					<div style={{ textWrap: "nowrap" }}>24h High</div>
					<div className="money-value">{formatPrice(price.high24Price)}</div>
				</div>
				<div  style={{ paddingLeft: "15px", display: 'flex', flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center'
				 }}>
					<div style={{ textWrap: "nowrap" }}>24h Low</div>
					<div className="money-value">{formatPrice(price.low24Price)}</div>
				</div>
				<div  style={{ paddingLeft: "15px", display: 'flex', flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center'
				 }}>
					<div style={{ textWrap: "nowrap" }}>24h Volume</div>
					<div className="money-value">{formatPrice(price.volume24)}</div>
				</div>
				<div  style={{ paddingLeft: "15px", display: 'flex', flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center'
				 }}>
					<div style={{ textWrap: "nowrap" }}>24h Amount</div>
					<div className="money-value">{formatPrice(price.amount24)}</div>
				</div>
				</div>
				</div>
			</div>
			</div>
		);
	};

	const renderAssetOption = (asset, price) => {
		if (!price) return null;
		const percentClass = (price.percent || 0) >= 0 ? "percent-plus" : "percent-minus";
		return (
			<div className="dropdown-option" key={asset}>
				<span className="crypto-icon-small" style={{ paddingLeft: "4px" }}>
					<img
						className="asset-option-img"
						src={`/icon/${asset.toLowerCase()}.png`}
						alt={asset}
						onError={(e) => {
							e.target.onerror = null;
							e.target.src = "/icon/default.png";
						}}
					/>
				</span>
				<span className="money-type" style={{ marginLeft: "5px" }}>
					{asset}&nbsp;
				</span>
				<span className="money-value">{formatPrice(price.price)}</span>
				&nbsp;&nbsp;
				<span className={percentClass}>{formatPercent(price.percent)}%</span>
			</div>
		);
	};

	const toggleDropdown = () => {
		setIsOpen(!isOpen);
	};

	const toggleDropdownMob = () => {
		setIsOpenMob(!isOpenMob);
	};

	const handleSelect = (assetType) => {
		onAssetSelect(assetType);
		setIsOpen(false);
	};

	const handleSelectMob = (assetType) => {
		onAssetSelect(assetType);
		setIsOpenMob(false);
	};

	return (
		<div className="custom-dropdown">
			<div className="custom-dropdown-selected" id={dropdownId} onClick={toggleDropdown}>
				{renderSelectedAsset()}
			</div>
			<div className="custom-dropdown-selectedMobile" id={dropdownId} onClick={toggleDropdownMob}>
				{renderSelectedAssetMobile()}
			</div>
			{isOpen && (
				<div className="custom-dropdown-options" id={optionsId}>
					{Array.isArray(currentPrices) && currentPrices
						  .filter((price) => price?.assetType !== selectedAsset)
						  .map((price) => ( <div key={price?.assetType} onClick={() => handleSelect(price?.assetType)}> {renderAssetOption(price?.assetType, price)} </div> ))}
				</div>
			)}

			{isOpenMob && (
				<div className="custom-dropdown-optionsMob" id={optionsId}>
					<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<h1 style={{ fontWeight: '600' }}>Futures</h1>
						<IoMdClose size={20} onClick={toggleDropdownMob} color="white" />
					</div>
				
					{Array.isArray(currentPrices) && currentPrices
						  .filter((price) => price?.assetType !== selectedAsset)
						  .map((price) => (
							<div key={price?.assetType} onClick={() => handleSelectMob(price?.assetType)}>
								{renderAssetOption(price?.assetType, price)}
							</div>
						))}
				</div>
			)}

		</div>
	);
};

export default memo(AssetSelector);
