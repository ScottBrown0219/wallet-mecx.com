import React, { useState, memo, useMemo } from "react";
import { useTrading } from "../../../hooks/useTrading";
import { Box, Select, MenuItem, Slider } from "@mui/material";
import { AvailableSpotUSDTBalance } from "../../common/Balances/Balances";
import { toaster } from "../../ui/toaster";
import { useAuth } from "../../../contexts/AuthContext";
import SideNav from "./SideNav";
import { FaAngleDown } from "react-icons/fa";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { IoIosSwap } from "react-icons/io";
import TransferModal from "../../common/Modal/TransferModal";





function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      style={{ minHeight: "400px" }}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const SpotOrderForm = ({ assetType, balances, currentPrice }) => {
    const [openChevron, setOpenChevron] = useState(false);
    const { isAuthenticated } = useAuth();
  const { placeSpotOrder, isProcessing } = useTrading();
  const [formData, setFormData] = useState({
    market: { amount: "" },
    limit: { amount: "", price: "" },
  });
  const [value, setValue] = React.useState(0);
  const [sellMode, setSellMode] = React.useState(0);

 const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const handleOpenTransfer = () => setIsTransferModalOpen(true);
  const handleCloseTransfer = () => setIsTransferModalOpen(false);

  const _balance = balances?.spotUSDTBalance || 10000;


  const marketMarks = useMemo(
    () => [
      {
        value: 0.2 * _balance,
        label: "20%",
      },
      {
        value: 0.4 * _balance,
        label: "40%",
      },
      {
        value: 0.6 * _balance,
        label: "60%",
      },
      {
        value: 0.8 * _balance,
        label: "80%",
      },
      {
        value: 1.0 * _balance,
        label: "100%",
      },
    ],
    [_balance]
  );


  const maxBTC = _balance / currentPrice

  const validateOrder = (data, type, positionType) => {
    const amount = parseFloat(data.amount);
    const price = type === "limit" ? parseFloat(data.price) : currentPrice;

    if (isNaN(amount) || amount <= 0) {
      throw new Error("Please enter a valid amount");
    }

    if (type === "limit" && (isNaN(price) || price <= 0)) {
      throw new Error("Please enter a valid price");
    }

    // Check balances
    if (positionType === "buy") {
      const totalCost = amount * price;
      if (totalCost > balances.spotUSDTBalance) {
        throw new Error("Insufficient USDT balance");
      }
    } else {
      const availableAmount = balances.spotBalances[assetType] || 0;
      if (amount > availableAmount) {
        throw new Error(`Insufficient ${assetType} balance`);
      }
    }

    return { amount, limitPrice: type === "limit" ? price : undefined };
  };

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  const handleInputChange = (type, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [type]: { ...prev[type], [field]: value },
    }));
  };

  const AltAssetBalances = () => {
    return (
      <span>
        <span className="text-grey">Available: </span>
        {balances.spotBalances[assetType]} {assetType}
       
      </span>
    );
  };

  const getTotalCost = (type) => {
    const amount = parseFloat(formData[type].amount) || 0;
    const price =
      type === "limit"
        ? parseFloat(formData.limit.price) || currentPrice
        : currentPrice;
    return (amount * price).toFixed(2);
  };

  const handleSubmit = async (type, positionType) => {
    if (isProcessing) return;

    try {
      const data = formData[type];
      const validatedData = validateOrder(data, type, positionType);

      await placeSpotOrder({
        spotAssetType: assetType,
        positionType,
        orderType: type,
        ...validatedData,
      });

      // Clear only amount after successful order
      setFormData((prev) => ({
        ...prev,
        [type]: { ...prev[type], amount: "" },
      }));
    } catch (error) {
      toaster.create({title: error.message, type: "error"});
    }
  };

  const userAvailableBalance = balances?.spotBalances?.[assetType] || 0;

  return (
    <div>
      <Box sx={{ width: "100%" }}>
       
      <div className="button-group">
  <button
    className={`order-button-spot mode w-50 ${
      sellMode ? "unselected" : "selected"
    }`}
    onClick={() => setSellMode(false)}
  >
    Buy
  </button>
  <button
    className={`order-button-spot mode w-50 ${
      !sellMode ? "unselected" : "selected sell-selected"
    }`}
    onClick={() => setSellMode(true)}
  >
    Sell
  </button>
</div>


   
<Box sx={{ width: "100%", marginTop: '5%' }}>
     <TransferModal
          isOpen={isTransferModalOpen}
          onClose={handleCloseTransfer}
        />
      <Select
        value={value}
        onChange={handleChange}
        displayEmpty
        inputProps={{ "aria-label": "Dropdown Tabs" }}
        onOpen={() => setOpenChevron(true)}
        onClose={() => setOpenChevron(false)}
        renderValue={(selected) => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: 'space-between',
              gap: 1,
            }}
          >
            <IoMdInformationCircleOutline size={20} color="#727585" />
            {selected === 0 ? "Market" : "Limit"}
            <FaAngleDown
                      size={20}
                      color="#727585"
                      style={{
                        transform: openChevron ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                      }}
                    />
          </Box>
        )}
        IconComponent={() => null} 
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          width: "100%",
          color: "white",
          backgroundColor: "#222529",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderRadius: "20px",
          paddingRight: "10px",
          paddingLeft: "10px",
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              backgroundColor: "#222529",
              borderRadius: '10px',
            },
          },
        }}

      >
        <MenuItem value={0}  sx={{ color: "white", fontWeight: '600' }}>Market</MenuItem>
        <MenuItem value={1}  sx={{ color: "white", fontWeight: '600' }}>Limit</MenuItem>
      </Select>
    </Box>
    
      </Box>
      <CustomTabPanel value={value} index={0}>
        <div className="input-list-group">
          {sellMode ? 
          <div style={{
            display: 'flex',
            justifyConntent: 'flex-start',
            alignItems: 'center',
            gap: '10px'
          }}>
          <AltAssetBalances />
          <IoIosSwap size={20} color="skyblue"
        onClick={handleOpenTransfer}
        style={{
          cursor: 'pointer'
        }}
        /> 
          </div> : 
          <div style={{
            display: 'flex',
            justifyConntent: 'flex-start',
            alignItems: 'center',
            gap: '10px'
          }}>
          <AvailableSpotUSDTBalance />
          <IoIosSwap size={20} color="skyblue"
        onClick={handleOpenTransfer}
        style={{
          cursor: 'pointer'
        }}
        /> 
          </div>}
          <div className="flex gap-10 flex-col w-full">
            <span style={{ width: 200 }}>
              <label>Amount:</label>
            </span>
            <div className="flex align-center gap-10">
              <input
                type="number"
                value={formData.market.amount}
                onChange={(e) =>
                  handleInputChange("market", "amount", e.target.value)
                }
                min="0"
                step="0.0001"
                style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center'  }}
              />
              <span className="unit-label">{assetType}</span>
            </div>
            <Slider
  aria-label="Default"
  valueLabelDisplay="auto"
  min={0}
  marks={
    sellMode
      ? [
          { value: 0.2 * userAvailableBalance, label: "20%" },
          { value: 0.4 * userAvailableBalance, label: "40%" },
          { value: 0.6 * userAvailableBalance, label: "60%" },
          { value: 0.8 * userAvailableBalance, label: "80%" },
          { value: userAvailableBalance, label: "100%" },
        ]
      : [
          { value: 0.2 * maxBTC, label: "20%" },
          { value: 0.4 * maxBTC, label: "40%" },
          { value: 0.6 * maxBTC, label: "60%" },
          { value: 0.8 * maxBTC, label: "80%" },
          { value: maxBTC, label: "100%" },
        ]
  }
  max={sellMode ? userAvailableBalance || 0 : maxBTC}
  step={0.0001}
  value={formData.market.amount}
  onChange={(e, newValue) => handleInputChange("market", "amount", newValue)}
  componentsProps={{ markLabel: { style: { color: "white" } } }}
  color="white"
/>

            {formData.market.amount && (
              <span className="estimated-cost">
                ≈ {getTotalCost("market")} USDT
              </span>
            )}
          </div>

          {isAuthenticated ? (
  <div className="button-group gap-10">
  {!sellMode ? (
    <button
      className="order-button long w-full"
      style={{
        borderRadius: '99px',
      }}
      onClick={() => handleSubmit("market", "buy")}
      disabled={isProcessing}
    >
      Buy
    </button>
  ) : (
    <button
      className="order-button short w-full"
      onClick={() => handleSubmit("market", "sell")}
      disabled={isProcessing}
      style={{
        borderRadius: '99px',
      }}
    >
      Sell
    </button>
  )}
</div>
          ): (
            <SideNav />
          )}
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <div className="input-list-group">
          {sellMode ? <AltAssetBalances /> : <AvailableSpotUSDTBalance />}
          <div className="flex gap-10 flex-col w-full">
            <span style={{ width: 200 }}>
              <label>Amount:</label>
            </span>
            <div className="flex align-center gap-10"
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
            >
              <input
                type="number"
                value={formData.limit.amount}
                onChange={(e) =>
                  handleInputChange("limit", "amount", e.target.value)
                }
                min="0"
                step="0.0001"
                style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%'  }}
              />
              <span className="unit-label">{assetType}</span>
            </div>

                    <Slider
                 aria-label="Default"
                 valueLabelDisplay="auto"
                 marks={marketMarks}
                 min={0}
                 max={_balance}
                 value={formData.limit.amount}
                 onChange={(e) =>
                  handleInputChange("limit", "amount", e.target.value)
                }
                 componentsProps={{ markLabel: { style: { color: "white" } } }}
                 color="white"
               />
          </div>
          <div className="flex gap-10 flex-col w-full">
            <span style={{ width: 200 }}>
              <label>Price:</label>
            </span>
            <div className="flex align-center gap-10"
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
<input
          type="number"
          value={formData.limit.price}
          onChange={(e) => handleInputChange("limit", "price", e.target.value)}
          style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%'  }}
        />
              <span className="unit-label">USDT</span>
            </div>

            {formData.limit.amount && (
            <span 
                style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%'  }}
            >
               {getTotalCost("limit")}
            </span>
          )}

          </div>
         
          {isAuthenticated ? (
  <div className="button-group gap-10">
  {!sellMode ? (
    <button
      className="order-button long w-full"
      onClick={() => handleSubmit("limit", "buy")}
      disabled={isProcessing}
      style={{
        borderRadius: '99px',
      }}
    >
      Buy
    </button>
  ) : (
    <button
      className="order-button short w-full"
      onClick={() => handleSubmit("limit", "sell")}
      disabled={isProcessing}
      style={{
        borderRadius: '99px',
      }}
    >
      Sell
    </button>
  )}
</div>
          ): (
            <SideNav />
          )}

        </div>
      </CustomTabPanel>
    </div>
  );
};

export default memo(SpotOrderForm);