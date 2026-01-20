import React, { useState } from "react";
import Portfolio from "./appdisplay/overview/Portfolio";
import AlertBox from "./appdisplay/overview/AlertBox";
import Cardcontainer from "./appdisplay/overview/Cardcontainer";
import { Typography, Button } from "@mui/material";
import "./header.css";
import SpotCardcontainer from "./appdisplay/spot/SpotCardcontainer";
import FuturesCardcontainer from "./appdisplay/futures/FuturesCardcontainer";
// import FuturesPortfolio from "./appdisplay/futures/FuturesPortfolio";
// import SpotPortfolio from "./appdisplay/spot/SpotPortfolio";
import AssetsList from "./appdisplay/spot/AssetsList";
import FuturesAssetsList from "./appdisplay/futures/FuturesAssetsList";

const Dashboard = () => {
    const [selectedComponent, setSelectedComponent] = useState("overview");
    const [showAsterisks, setShowAsterisks] = useState(false); // To toggle between actual values and asterisks


    // Handle button click to switch components
    const handleButtonClick = (component) => {
        setSelectedComponent(component);
    };

    const handleVisibilityToggle = () => {
        setShowAsterisks(!showAsterisks); // Toggle between showing actual values and asterisks
    };

    const handleSectionClick = (section) => {
        setSelectedComponent(section); // Switch to 'spot' or 'futures' when clicked
    };

    return (
        <div className="mobileApp">
            <div className="dashboard">
                <header className="header">
                    <nav className="nav-header">
                        
                        <Button
                            variant="text"
                            onClick={() => handleButtonClick("overview")}
                            color={selectedComponent === "overview" ? "primary" : "default"}
                        >
                            <Typography variant="h6" sx={{ textTransform: "none"}} >Overview</Typography>
                        </Button>
                        <Button
                            variant="text"
                            onClick={() => handleButtonClick("spot")}
                            color={selectedComponent === "spot" ? "primary" : "default"}
                        >
                            {/* Spot */}
                            <Typography variant="h6" sx={{textTransform: "none"}}>Spot</Typography>
                        </Button>
                        <Button
                            variant="text"
                            onClick={() => handleButtonClick("futures")}
                            color={selectedComponent === "futures" ? "primary" : "default"}
                        >
                            {/* Futures */}
                            <Typography variant="h6" sx={{  textTransform: "none"}}>Futures</Typography>
                        </Button>
                    </nav>
                </header>
                <div className="container">

                    {/* Conditionally render components */}
                    {selectedComponent === "overview" && <>
                        <AlertBox />
                        <Cardcontainer />
                        <Portfolio showAsterisks={showAsterisks}  handleSectionClick={handleSectionClick}/>
                    </>
                    }
                    {selectedComponent === "spot" && <>
                        <AlertBox />
                        <SpotCardcontainer />
                        <AssetsList />
                    </>}
                    {selectedComponent === "futures" && <>
                        <AlertBox />
                        <FuturesCardcontainer />
                        <FuturesAssetsList />
                    </>}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
