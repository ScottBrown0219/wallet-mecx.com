import React, { useState, memo, useMemo } from "react";
import { MenuItem, Box, Select, Slider, Button, Popover, Modal } from "@mui/material";
import { useTrading } from "../../../hooks/useTrading";
import { useTrading as useTradingContext } from "../../../contexts/TradingContext";
import { AvailableUSDTBalance } from "../../common/Balances/Balances";
import { toaster } from "../../ui/toaster";
import { useAuth } from "../../../contexts/AuthContext";
import { FaAngleDown } from "react-icons/fa";
import { IoMdInformationCircleOutline } from "react-icons/io";
import "./styles.css";
import TransferModal from "../../common/Modal/TransferModal";
import { IoIosSwap } from "react-icons/io";



const followersMarks = [
  {
    value: 1,
    label: "1x",
  },
  {
    value: 50,
    label: "50x",
  },
  {
    value: 100,
    label: "100x",
  },
  {
    value: 150,
    label: "150x",
  },
  {
    value: 200,
    label: "200x",
  },
  {
    value: 250,
    label: "250x",
  },
  {
    value: 300,
    label: "300x",
  },
];

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;


  return (
    <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} style={{ minHeight: "400px" }} {...other} >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `order-tab-${index}`,
    "aria-controls": `order-tabpanel-${index}`,
  };
}

const FuturesOrderForm = ({ assetType, balance }) => {
  const customColor = "#7d72f6"; 
  const [openChevron, setOpenChevron] = useState(false);
  const { isAuthenticated } = useAuth();
  const { placeFuturesOrder, isProcessing, futuresCurrentPrices } = useTrading();
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const handleOpenTransfer = () => setIsTransferModalOpen(true);
  const handleCloseTransfer = () => setIsTransferModalOpen(false); 
  const { balances } = useTradingContext(); 
  const _balance = balances?.futuresUSDTBalance || 10000; 
  const [value, setValue] = React.useState(0); 
  const [formData, setFormData] = useState({ market: { amount: "", leverage: "1" }, limit: { amount: "", leverage: "1", limitPrice: "" }, });
  const [anchorEl, setAnchorEl] = React.useState(null);
  const currentPrice = futuresCurrentPrices.find((p) => p.assetType === assetType)?.price || 0;
  
  const handleChange = (event) => { 
    setValue(event.target.value); 
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "leverage-popover" : undefined;

  const handleInputChange = (type, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [type]: { ...prev[type], [field]: value },
    }));
  };

  const validateOrder = (data, type) => {
    const amount = parseFloat(data.amount);
    const leverage = parseFloat(data.leverage);
    const limitPrice =
      type === "limit" ? parseFloat(data.limitPrice) : undefined;

    if (isNaN(amount) || amount <= 0) {
      throw new Error("Please enter a valid amount");
    }

    if (amount > balance) {
      throw new Error("Insufficient balance");
    }

    if (isNaN(leverage) || leverage < 1 || leverage > 300) {
      throw new Error("Leverage must be between 1 and 300");
    }

    if (type === "limit" && (isNaN(limitPrice) || limitPrice <= 0)) {
      throw new Error("Please enter a valid limit price");
    }

    return { amount, leverage, limitPrice };
  };

  const handleSubmit = async (type, positionType) => {
    if (isProcessing) return;

    try {
      const data = formData[type];
      const validatedData = validateOrder(data, type);

      await placeFuturesOrder({
        futuresAssetType: assetType,
        positionType: positionType === "long" ? "Long" : "Short",
        orderType: type,
        ...validatedData,
      });

      // Only clear amount after successful order
      setFormData((prev) => ({
        ...prev,
        [type]: { ...prev[type], amount: "" },
      }));
    } catch (error) {
      toaster.create({title: error.message, type: "error"});
    }
  };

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


  return (
    <div style={{ flex: 0,}}>
      <Box sx={{ width: "100%"}}>
        <TransferModal isOpen={isTransferModalOpen} onClose={handleCloseTransfer} />
        <Box sx={{ width: "100%", marginTop: '5%' }}>
          <Select 
            value={value} onChange={handleChange} displayEmpty inputProps={{ "aria-label": "Dropdown Tabs" }} 
            onOpen={() => setOpenChevron(true)} onClose={() => setOpenChevron(false)} renderValue={(selected) => (
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: 'space-between', gap: 1, }} >
                <IoMdInformationCircleOutline size={20} color="#727585" /> 
                {selected === 0 ? "Market" : "Limit"}
                <FaAngleDown size={20} color="#727585" style={{ transform: openChevron ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease", }} />
              </Box>
            )}
            IconComponent={() => null} 
            sx={{ borderBottom: 1, borderColor: "divider", width: "100%", color: "white", backgroundColor: "#222529", display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "20px",}}
            MenuProps={{ PaperProps: { sx: { backgroundColor: "#222529", borderRadius: '10px', }, }, }}
          >
            <MenuItem value={0} sx={{ color: "white", fontWeight: '600' }}>Market</MenuItem>
            <MenuItem value={1} sx={{ color: "white", fontWeight: '600' }}>Limit</MenuItem>
          </Select>
        </Box>
        
        <CustomTabPanel value={value} index={0}>
          <div className="input-list-group">
            <div style={{ display: 'flex', justifyConntent: 'flex-start', alignItems: 'center', gap: '10px' }}>
              <AvailableUSDTBalance />
              <IoIosSwap size={20} color="skyblue" onClick={handleOpenTransfer} style={{ cursor: 'pointer' }} /> 
            </div>
            <div className="flex gap-10 flex-col w-full">
              <span style={{ width: 200 }}>
                <label>Margin</label>
                <span className="unit-label">(USDT)</span>
              </span>
              <input
                type="number"
                value={formData.market.amount}
                onChange={(e) => handleInputChange("market", "amount", e.target.value) }
                placeholder={`Quantity`}
                min="1"
                style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%'  }}
              />
              <Slider
                aria-label="Default"
                valueLabelDisplay="auto"
                marks={marketMarks}
                min={0}
                max={_balance}
                value={formData.market.amount}
                onChange={(e, val) => handleInputChange("market", "amount", val)}
                componentsProps={{ markLabel: { style: { color: "white" } } }}
                color="white"
              />
            </div>
           

            {isAuthenticated ? (
            <div>
              <div>
                <Button aria-describedby={id} variant="contained" onClick={handleClick} className="float-right" style={{  borderRadius: '10px', backgroundColor: '#222529',  textAlign: 'center',  }} >
                  {formData.market.leverage}x
                </Button>
                <div>Leverage</div>
                <Modal
                  open={open} onClose={handleClose} 
                  sx={{
                   display: "flex",
                   alignItems: "center",
                   justifyContent: "center",
                   backgroundColor: "rgba(0, 0, 0, 0.5)",
                 }}
                 BackdropProps={{
                   sx: {
                     backgroundColor: "transparent", 
                   },
                 }}
                >
                  <Box
                sx={{ width: "90%", maxWidth: "400px", bgcolor: "#000", p: 3, borderRadius: "10px", color: "white" }}
                  >
                  <div style={{ padding: 12 }}>
                    <input type="number"
                      value={formData.market.leverage}
                      onChange={(e) => handleInputChange("market", "leverage", e.target.value) }
                      className="leverage-input flex-1"
                      style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%', color: 'white'  }}
                    />
                    <Slider
                      aria-label="Default"
                      valueLabelDisplay="auto"
                      min={1}
                      max={300}
                      sx={{ color: 'white' }}
                       componentsProps={{ markLabel: { style: { color: "white" } } }}
                      marks={followersMarks}
                      value={formData.market.leverage}
                      onChange={(e, val) =>
                        handleInputChange("market", "leverage", val)
                      }
                    />
                  </div>
                  <button
                onClick={handleClose}
                style={{
                  backgroundColor: '#28a745',
                  borderRadius: '99px',
                  color: 'white',
                  width: '100%',
                  padding: '10px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>
                  Submit
                </button>
                  </Box>
                </Modal>
              </div>
              <div className="button-groupMarket" >
                <button className="long" onClick={() => handleSubmit("market", "long")} disabled={isProcessing} >
                 Open Long
                </button>
                <button className="short" onClick={() => handleSubmit("market", "short")} disabled={isProcessing} >
                  Open Short
                </button>
              </div>
            </div>
            ) : ( 
            <div style={{ display: "flex", flexDirection: 'column', gap: '10px', marginTop: '10%', }}>
              <button  className="register-button" >
                <a href="/register"> Sign Up </a>
              </button>
              <button className="login-button" >
                <a href="/login"> Login </a>
              </button>
            </div> )}
          </div>
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
          <div className="input-list-group">
            <div style={{ display: 'flex', justifyConntent: 'flex-start', alignItems: 'center', gap: '10px' }}>
              <AvailableUSDTBalance />
              <IoIosSwap size={20} color="skyblue" onClick={handleOpenTransfer} style={{ cursor: 'pointer' }} /> 
            </div>
            <div className="flex gap-10 flex-col w-full">
              <span style={{ width: 200 }}>
                <label>Margin</label>
                <span className="unit-label">(USDT)</span>
              </span>
              <input
                type="number"
                value={formData.limit.amount}
                onChange={(e) => handleInputChange("limit", "amount", e.target.value) }
                min="1" style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%'  }}
              />
              <Slider
                aria-label="Default"
                valueLabelDisplay="auto"
                marks={marketMarks}
                min={0}
                max={_balance}
                value={formData.limit.amount}
                color="white"
                onChange={(e, val) => handleInputChange("limit", "amount", val) } 
                componentsProps={{ markLabel: { style: { color: "white" } } }}
              />
            </div>
            {isAuthenticated ? ( 
            <div> 
              <div>
                <div className="flex gap-10 flex-col w-full">
                  <span style={{ width: 200 }}> 
                    <label>Limit Price </label>
                    <span className="unit-label">(USDT)</span>
                  </span>
                  <input
                    type="number" value={formData.limit.limitPrice}
                    onChange={(e) => handleInputChange("limit", "limitPrice", e.target.value) }
                    placeholder={currentPrice.toFixed(2)}
                    style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%'  }}
                  />
                </div>
                <Button aria-describedby={id} variant="contained" onClick={handleClick} className="float-right" style={{  borderRadius: '10px', backgroundColor: '#222529',  textAlign: 'center'  }} >
                {formData.limit.leverage}x
                </Button>
                <div>Leverage</div>
                <Modal 
             open={open} onClose={handleClose} 
             sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
            BackdropProps={{
              sx: {
                backgroundColor: "transparent", 
              },
            }}
                >
                    <Box 
                    sx={{ width: "90%", maxWidth: "400px", bgcolor: "#000", p: 3, borderRadius: "10px", color: "white" }}
                    >
                      <h1>Leverage</h1>
                <div style={{ padding: 12 }}>
                  <input type="number" value={formData.limit.leverage}
                    onChange={(e) => handleInputChange("limit", "leverage", e.target.value) }
                    className="leverage-input flex-1"
                    style={{ width: "100%", borderRadius: '10px', backgroundColor: '#222529', padding: '10px', textAlign: 'center', marginBottom: '5%', color: 'white'  }}
                  />
                  <Slider 
              aria-label="Default"
              valueLabelDisplay="auto"
              min={1}
              max={300}
              sx={{ color: 'white' }}
              componentsProps={{ markLabel: { style: { color: "white" } } }}
              marks={followersMarks}
              value={formData.limit.leverage}
              onChange={(e, val) =>
                handleInputChange("limit", "leverage", val)
              }
                  />
                </div>
                <button
                onClick={handleClose}
                style={{
                  backgroundColor: '#28a745',
                  borderRadius: '99px',
                  color: 'white',
                  width: '100%',
                  padding: '10px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>
                  Submit
                </button>
                </Box>
                </Modal>        
              </div>
            
              <div className="button-groupMarket " >
                <button className="long" onClick={() => handleSubmit("limit", "long")} disabled={isProcessing} >
                 Open Long
                </button>
                <button className="short"  onClick={() => handleSubmit("limit", "short")} disabled={isProcessing} >
                  Open Short
                </button>
              </div>
            </div>
            ): (
            <div style={{ display: "flex", flexDirection: 'column', gap: '10px', marginTop: '10%', }}>
              <button  className="register-button" >
                <a href="/register"> Sign Up </a>
              </button>
              <button className="login-button" >
                <a href="/login" > Login </a>
              </button>
            </div> )}
          </div>
        </CustomTabPanel>
      </Box>
    </div>
  );
};

export default memo(FuturesOrderForm);