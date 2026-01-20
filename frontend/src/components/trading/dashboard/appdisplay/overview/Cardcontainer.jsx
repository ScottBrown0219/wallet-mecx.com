import React, { useState } from "react";
import {
    Button, Typography, Box, SwipeableDrawer, Divider, Card, CardContent, IconButton
} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CheckIcon from "@mui/icons-material/Check";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

import "./cardcontainer.css";
import { SpaRounded } from "@mui/icons-material";
import { Flex } from "@chakra-ui/react";

const cryptos = ["BTC", "ETH", "MX", "USDC", "USDT"];
const currencies = [
    { symbol: "$", code: "USD" },
    { symbol: "€", code: "EUR" },
    { symbol: "£", code: "GBP" },
    { symbol: "¥", code: "JPY" },
    { symbol: "₩", code: "KRW" },
    { symbol: "₫", code: "VND" },
    { symbol: "₺", code: "TRY" },
    { symbol: "HK$", code: "HKD" }
];

const Cardcontainer = () => {
    const [state, setState] = useState({ bottom: false });
    const [drawerType, setDrawerType] = useState('');
    const [selectedCrypto, setSelectedCrypto] = useState("BTC");
    const [selectedCurrency, setSelectedCurrency] = useState({ symbol: "$", code: "USD" });
    const [isValueHidden, setIsValueHidden] = useState(false);


    // Open Drawer & Set Type
    const openDrawerWithType = (type) => {
        setState({ bottom: true });
        setDrawerType(type);
    };

    // Close Drawer
    const closeDrawer = () => {
        setState({ bottom: false });
        setDrawerType('');
    };

    const [isDepositOpen, setIsDepositOpen] = useState(false);

    const openDepositDrawer = () => {
        setIsDepositOpen(true);
    };

    const closeDepositDrawer = () => {
        setIsDepositOpen(false);
    };

    const toggleVisibility = () => {
        setIsValueHidden(!isValueHidden);
    };


    return (
        <div className="Cardcontainer">
            <div className="balance-card">
                <div className="content">
                    <div className="cardcontent">
                        <Typography variant="h6">
                            Total Value
                            <IconButton onClick={toggleVisibility}>
                                <VisibilityOutlinedIcon sx={{color:"gray"}} fontSize="medium" />
                            </IconButton>
                        </Typography>
                        <a className="coin">
                            <MonetizationOnOutlinedIcon fontSize="medium" style={{ color: "white" }} />
                            Saving &gt;
                        </a>
                    </div>

                    <Typography variant="h4">
                        {isValueHidden ? "**" : "0"}
                        <a className="small">
                        {selectedCrypto}
                            <Button onClick={() => openDrawerWithType('crypto')}>
                                <KeyboardArrowDownIcon style={{ fontSize: 20, color: "gray" }} />
                            </Button>
                        </a>
                    </Typography>

                    <Typography color="textSecondary">
                        ≈ {isValueHidden ? "**" : "0"} 
                        {selectedCurrency.symbol} {selectedCurrency.code}
                        <Button onClick={() => openDrawerWithType('currency')}>
                            <KeyboardArrowDownIcon style={{ fontSize: 20, color: "gray" }} />
                        </Button>
                    </Typography>

                    <div className="actions">
                        <Button
                            variant="contained"
                            size="large"
                            color="primary"
                            onClick={() => openDrawerWithType('overviewdeposit')}
                        >
                            Deposit
                        </Button>
                        <Button variant="outlined" size="large" color="primary">Withdraw</Button>
                        <Button variant="outlined" size="large" color="primary">Transfer</Button>
                    </div>
                </div>
            </div>

            {/* Drawer - Bottom Modal */}
            <SwipeableDrawer
                anchor="bottom"
                open={state.bottom}
                onClose={closeDrawer}
                onOpen={() => setState({ bottom: true })}
                PaperProps={{
                    sx: {
                        height: "50vh",
                        borderTopLeftRadius: "20px",
                        borderTopRightRadius: "20px",
                        overflow: "hidden",
                        backgroundColor: "#1c1c1c",
                        color: "white"
                    }
                }}
            >
                <Box sx={{ padding: 3 }}>
                    {/* Crypto Selection UI */}

                    {drawerType === 'crypto' ? (
                        <>
                            <Typography className="overviewtoselect" display={"flex"} justifyContent={"space-around"} variant="h6">
                                <Typography style={{ fontSize: "20px" }} sx={{ textTransform: "none" }} onClick={() => setDrawerType("crypto")}>Crypto</Typography>
                                <Typography style={{ fontSize: "20px" }} sx={{ textTransform: "none" }} onClick={() => setDrawerType("currency")}>Currency</Typography>
                            </Typography>
                            <Divider sx={{ backgroundColor: "#333", margin: "10px 0" }} />
                            <Box sx={{ maxHeight: "40vh", overflowY: "auto" }}>
                                {cryptos.map((crypto) => (
                                    <Box
                                        key={crypto}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            padding: 2,
                                            cursor: "pointer",
                                            backgroundColor: selectedCrypto === crypto ? "#2b2b2b" : "transparent"
                                        }}
                                        onClick={() => { setSelectedCrypto(crypto); closeDrawer(); }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 18,
                                                color: selectedCrypto === crypto ? "blue" : "white",
                                                fontWeight: selectedCrypto === crypto ? "bold" : "normal"
                                            }}
                                        >
                                            {crypto}
                                        </Typography>
                                        {selectedCrypto === crypto && <CheckIcon sx={{ color: "blue" }} />}
                                    </Box>
                                ))}
                            </Box>
                        </>
                    ) : drawerType === 'currency' ? (
                        <>
                            <Typography className="overviewtoselect" display={"flex"} justifyContent={"space-around"} variant="h6">
                                <Typography style={{ fontSize: "20px" }} sx={{ textTransform: "none", }} onClick={() => setDrawerType("crypto")}>Crypto</Typography>
                                <Typography style={{ fontSize: "20px" }} sx={{ textTransform: "none", }} onClick={() => setDrawerType("currency")}>Currency</Typography>
                            </Typography>
                            <Divider sx={{ backgroundColor: "#333", margin: "10px 0" }} />
                            <Box sx={{ maxHeight: "32vh", overflowY: "auto" }}>
                                {currencies.map(({ symbol, code }) => (
                                    <Box
                                        key={code}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            padding: 2,
                                            cursor: "pointer",
                                            backgroundColor: selectedCurrency.code === code ? "#2b2b2b" : "transparent"
                                        }}
                                        onClick={() => { setSelectedCurrency({ symbol, code }); closeDrawer(); }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 18,
                                                color: selectedCurrency.code === code ? "blue" : "white",
                                                fontWeight: selectedCurrency.code === code ? "bold" : "normal"
                                            }}
                                        >
                                            {symbol} {code}
                                        </Typography>
                                        {selectedCurrency.code === code && <CheckIcon sx={{ color: "blue" }} />}
                                    </Box>
                                ))}
                            </Box>
                        </>
                    ) : drawerType === 'overviewdeposit' ? (
                        <div className="deposit-drawer">
                            <Typography className="overviewdeposit" variant="h6">
                                <Typography style={{ fontSize: "20px" }} >Please Select Deposit Method</Typography>
                            </Typography>
                            <Divider sx={{ backgroundColor: "#333", margin: "10px 0" }} />
                            <Box sx={{ maxHeight: "40vh", overflowY: "auto" }} >
                                I have Crypto
                                <Card variant="outlined" sx={{ mb: 2, cursor: "pointer", background:"#29292eab" }} style={{borderRadius:"2rem"}}>
                                    <CardContent>
                                        <Box display="flex" alignItems="center">
                                            <IconButton>
                                                <AccountBalanceWalletIcon color="primary" />
                                            </IconButton>
                                            <Box ml={2}>
                                                <Typography color="gray" variant="h6">Deposit Crypto</Typography>
                                                <Typography variant="body2" color="gray">
                                                    Transfer crypto from other crypto wallets or platforms
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>

                                <Divider />

                                {/* Buy Crypto */}
                                I don't have Crypto
                                <Card variant="outlined" sx={{ mt: 2, cursor: "pointer", backgroundColor:"#29292eab" }} style={{borderRadius:"2rem"}} >
                                    <CardContent>
                                        <Box display="flex" alignItems="center">
                                            <IconButton>
                                                <CreditCardIcon color="primary" />
                                            </IconButton>
                                            <Box ml={2}>
                                                <Typography color="gray" variant="h6">Buy Crypto</Typography>
                                                <Typography variant="body2" color="gray">
                                                    Supports buying crypto with Visa, Mastercard, PayPal, and bank transfer
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Box>
                        </div>
                    ) : null}
                    <Button
                        style={{borderRadius:"2rem"}}
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ marginTop: 3 }}
                        onClick={closeDrawer}
                    >
                        Close
                    </Button>
                </Box>
            </SwipeableDrawer>
        </div>
    );
};

export default Cardcontainer;
