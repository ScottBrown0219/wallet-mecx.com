import React, { useState, useEffect } from "react";
import { Container, Typography, Checkbox, FormControlLabel, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, Box, InputBase, IconButton, TextField, InputAdornment } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import "./futuresassetslist.css";

const FuturesAssetsList = () => {
    const [openSearch, setOpenSearch] = useState(false); // state to toggle search bar
    const [navbarShrink, setNavbarShrink] = useState(false); // state to control navbar shrinking
    const [hideSmallBalances, setHideSmallBalances] = useState(false); // state to hide small balances
    const [searchQuery, setSearchQuery] = useState(""); // state to store search query

    // Handle scroll and shrink navbar
    const handleScroll = () => {
        if (window.scrollY > 50) {
            setNavbarShrink(true); // Shrink navbar after scrolling 50px
        } else {
            setNavbarShrink(false); // Revert navbar when scrolled back to top
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll); // Clean up event listener on unmount
        };
    }, []);

    const handleSearchClick = () => {
        setOpenSearch((prev) => !prev); // toggle search visibility
    };

    // Handle change in search query
    const handleSearchChange = (event) => {
        setSearchQuery(event.target.value.toLowerCase()); // Update the search query in lowercase
    };

    // Assets list
    const assets = [
        { id: 1, name: "USDT", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 2, name: "BTC", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 3, name: "ETH", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 4, name: "BSV", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 5, name: "BCH", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 6, name: "CRV", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 7, name: "ATOM", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 8, name: "SOL", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 9, name: "AVAX", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 10, name: "CHC", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 11, name: "ETC", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 12, name: "XRP", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 13, name: "XLM", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },
        { id: 14, name: "LINK", usdValue: "≈0 USD", total: "0", bonus: "0", pnl: "0", wallet: "0", margin: "0" },

    ];

    // Filter the assets to hide those with amount 0 if hideSmallBalances is true
    // Also filter the assets based on the search query (case-insensitive)
    const filteredAssets = assets
        .filter((asset) => !hideSmallBalances || parseFloat(asset.total) > 50) // Hide small balances
        .filter((asset) => asset.name.toLowerCase().includes(searchQuery)); // Search filter

    return (
        <Container maxWidth="sm" className="assets-container">

            {/* Shrink Navbar - Search Bar */}
            <Box className={`futuressearch-bar ${navbarShrink ? 'shrink' : ''}`}>
                <Typography variant="h6" className="title">Assets List</Typography>
                <div style={{ display: 'flex', alignItems: 'center', marginInlineStart: 'auto' }}>
                    {/* Animated Search Input */}
                    <TextField
                        variant="outlined"
                        placeholder="Search..."
                        value={searchQuery} // Bind search query to the input
                        onChange={handleSearchChange} // Handle input change
                        sx={{
                            borderColor: 'white', backgroundColor: 'gray', borderRadius: 1,
                            width: openSearch ? '260px' : '0px', // expand to the left
                            transition: 'width 0.3s ease', // smooth transition
                            visibility: openSearch ? 'visible' : 'hidden', // toggle visibility
                            opacity: openSearch ? 1 : 0, // fade in/out
                            marginLeft: '10px',
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: "white", fontSize: 20 }} />
                                </InputAdornment>
                            ),
                        }}
                    />
                </div>
                {/* Search Icon Button */}
                <IconButton onClick={handleSearchClick} sx={{ marginRight: 2 }}>
                    <SearchIcon fontSize="medium" sx={{ color: "white" }} />
                </IconButton>
            </Box>

            {/* futuresFilters */}
            <Box className="futuresfilters">
                <FormControlLabel
                    control={<Checkbox style={{ color: "white" }} checked={hideSmallBalances} onChange={() => setHideSmallBalances(!hideSmallBalances)} />}
                    label="Hide small balances (greater than 50)"
                    className="filter-label"
                />
            </Box>

            {/* Assets List */}
            <List style={{paddingBottom:"50px"}}>
                {filteredAssets.map((asset, index) => (
                    <React.Fragment key={asset.id}>
                        <ListItem className="asset-item">
                            <div className="list">
                                <div className="categ">
                                    <ListItemAvatar>
                                        <Avatar src={`/icon/${asset.name.toLowerCase()}.png`} className="asset-icon" />
                                    </ListItemAvatar>
                                    <Typography>{asset.name}</Typography>
                                </div>
                                <div className="data">
                                    <div className="line1">
                                        <div className="line1-1">
                                            <Typography color="gray" >Total Equity</Typography>
                                            <Typography color="white" >{asset.total}</Typography>
                                        </div>
                                        <div className="line1-2">
                                            <Typography color="gray" >Bonus</Typography>
                                            <Typography color="white" >{asset.bonus}</Typography>
                                        </div>
                                    </div>
                                    <div className="line2">
                                        <div className="line2-1">
                                            <Typography color="gray" >Unrealized PNL</Typography>
                                            <Typography color="white" >{asset.pnl}</Typography>
                                        </div>
                                        <div className="line2-2">
                                            <Typography color="gray" >Wallet Balance</Typography>
                                            <Typography color="white" >{asset.wallet}</Typography>
                                        </div>
                                    </div>
                                    <div className="line3">
                                        <Typography color="gray" >Available Margin</Typography>
                                        <Typography color="white" >{asset.margin}</Typography>
                                    </div>
                                </div>

                            </div>
                        </ListItem>
                        {index < filteredAssets.length - 1 && <Divider />}
                    </React.Fragment>
                ))}
            </List>
        </Container>
    );
};

export default FuturesAssetsList;
