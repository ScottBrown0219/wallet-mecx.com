import React from "react";
import { Typography, Box } from "@mui/material";
import "./alertbox.css";

const AlertBox = () => {
    return (
        <div className="alert-box">
            <Typography>
                <Box className = "trans-box"
                    sx={{
                        whiteSpace: "nowrap",
                        display: "inline-block",
                        animation: "moveText 13s linear infinite",
                        "@keyframes moveText": {
                            from: { transform: "translateX(100%)" },
                            to: { transform: "translateX(-100%)" },
                        },
                    }}
                >
                    ⚠ Region where you are located. If you have any questions, kindly contact ME.
                </Box>
            </Typography>
        </div>
    );
};

export default AlertBox;
