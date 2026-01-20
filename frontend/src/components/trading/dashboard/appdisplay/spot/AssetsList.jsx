import React, { useState, useEffect } from "react";
import { Container, Typography, Checkbox, FormControlLabel, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, Box, InputBase, IconButton, TextField, InputAdornment, Icon } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import "./assetslist.css";

const AssetsList = () => {
    const [openSearch, setOpenSearch] = useState(false); // state to toggle search bar
    const [navbarShrink, setNavbarShrink] = useState(false); // state to control navbar shrinking
    const [hideSmallBalances, setHideSmallBalances] = useState(false); // state to hide small balances
    const [simplifiedList, setSimplifiedList] = useState(false);
    const [searchQuery, setSearchQuery] = useState(""); // state to store search query

    // Handle scroll and shrink navbar
    const handleScroll = () => {
        if (window.scrollY > 10) {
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
        { id: 1, name: "USDT", fullName: "Tether", amount: "0", usdValue: "≈0 USD", icon: "usdt" },
        { id: 2, name: "BTC", fullName: "Bitcoin", amount: "0", usdValue: "≈0 USD", icon: "btc" },
        { id: 3, name: "ETH", fullName: "Ethereum", amount: "30", usdValue: "≈0 USD", icon: "eth" },
        { id: 4, name: "SOL", fullName: "Solana", amount: "30", usdValue: "≈0 USD", icon: "sol" },
        { id: 5, name: "MX", fullName: "MX token", amount: "55", usdValue: "≈150 USD", icon: "tkn" },
    ];

    // Filter the assets to hide those with amount 0 if hideSmallBalances is true
    // Also filter the assets based on the search query (case-insensitive)
    const filteredAssets = assets
        .filter((asset) => !hideSmallBalances || parseFloat(asset.amount) > 50) // Hide small balances
        .filter((asset) => asset.name.toLowerCase().includes(searchQuery) || asset.fullName.toLowerCase().includes(searchQuery)); // Search filter

    return (
        <Container maxWidth="sm" className="assets-container">

            {/* Shrink Navbar - Search Bar */}
            <Box className={`search-bar ${navbarShrink ? 'shrink' : ''}`}>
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

            {/* Filters */}
            <Box className="filters">
                <FormControlLabel
                    control={<Checkbox style={{ color: "white" }} checked={hideSmallBalances} onChange={() => setHideSmallBalances(!hideSmallBalances)} />}
                    label="Hide small balances (greater than 50)"
                    className="filter-label"
                />
                <FormControlLabel
                    control={<Checkbox style={{ color: "white" }} checked={simplifiedList} onChange={() => setSimplifiedList(!simplifiedList)} />}
                    label="Simplified List"
                    className="filter-label"
                />
            </Box>

            {/* Assets List */}
            <List className="futures-scroll" style={{paddingBottom:"50px"}}>
                {filteredAssets.map((asset, index) => (
                    <React.Fragment key={asset.id}>
                        <ListItem className="asset-item">
                            <ListItemAvatar>
                                {/* <Icon src = {`/icon/${asset.name.toLowerCase()}.png`}></Icon> */}
                                <Avatar src={`/icon/${asset.name.toLowerCase()}.png`} className="asset-icon" />
                            </ListItemAvatar>
                            <ListItemText
                                primary={<span className="asset-name">{asset.name}</span>}
                                secondary={<span className="asset-fullname">{asset.fullName}</span>}
                            />
                            <Box className="asset-info">
                                <Typography className="asset-amount">{asset.amount}</Typography>
                                <Typography className="asset-usd">{asset.usdValue}</Typography>
                            </Box>
                        </ListItem>
                        {index < filteredAssets.length - 1 && <Divider />}
                    </React.Fragment>
                ))}
            </List>
        </Container>
    );
};

export default AssetsList;
