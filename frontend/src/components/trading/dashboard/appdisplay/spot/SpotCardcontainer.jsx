import React, { useState } from "react";
import { Button, Typography, Box, SwipeableDrawer, List, ListItem, ListItemButton, ListItemText, Divider, ListItemIcon } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import PieChartOutlinedIcon from "@mui/icons-material/PieChartOutlined";
import CenterFocusStrongOutlinedIcon from "@mui/icons-material/CenterFocusStrongOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";


import "./spotcardcontainer.css";

const SpotCardcontainer = () => {
  const [state, setState] = useState({
    bottom: false,
  });

  const [content, setContent] = useState(''); // State to store dynamic content (USD or BTC)

  // Toggle the drawer open/close
  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setState({ ...state, [anchor]: open });
  };

  // Handle button click to show USD or BTC content
  const handleButtonClick = (buttonType) => {
    if (buttonType === 'usd') {
      setContent('This is USD content.'); // Set content for USD
    } else if (buttonType === 'btc') {
      setContent('This is BTC content.'); // Set content for BTC
    }
  };

  // Drawer content (e.g., Inbox, Starred, etc.)
  const list = (anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <List>
        {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['All mail', 'Trash', 'Spam'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <div className="SpotCardcontainer">
      <div className="spotbalance-card">
        <div className="spotcontent">
          <div className="spotcardcontent">
            <Typography variant="h6">Equity Value <VisibilityOutlinedIcon fontSize="medium" /></Typography>
            <div className="s">
              <a className="sss">
                <PieChartOutlinedIcon className="ss" fontSize="medium" style={{ color: "gray" }} />
              </a>
              <a className="ss">
                <MonetizationOnOutlinedIcon fontSize="medium" style={{ color: "white" }} />
              </a>
            </div>
            {/* <MonetizationOnOutlinedIcon fontSize="medium" style={{ color: "white" }} /> */}
            {/* <MonetizationOnOutlinedIcon fontSize="large" style={{ color: "white" }} /> */}
          </div>
          <Typography variant="h4">
            0&nbsp;
            <a className="small">
              BTC
              <Button onClick={() => { toggleDrawer('bottom', true); handleButtonClick('usd'); }}>
                <KeyboardArrowDownIcon style={{ fontSize: 20, color: "gray" }} />
              </Button>
            </a>
          </Typography>
          <Typography className="m" color="gray">
            ≈ 0 USD
            <Button onClick={() => { toggleDrawer('bottom', true); handleButtonClick('btc'); }}>
              <KeyboardArrowDownIcon style={{ fontSize: 20, color: "gray" }} />
            </Button>
          </Typography>
          <Typography className="analysis" color="white" >
            <BarChartOutlinedIcon fontSize="medium" style={{ color: "white" }} />
            PNL Analysis
            <Button >
              <a> &gt;</a>
              {/* <KeyboardArrowDownIcon style={{ fontSize: 20, color: "gray" }} /> */}
            </Button>
          </Typography>
          <div className="spotactions">
            <div className="up">
              <Button variant="contained" size="large" color="primary">Deposit</Button>
              <Button variant="outlined" size="large" color="primary">Withdraw</Button>
              <Button variant="outlined" size="large" color="primary">Transfer</Button>
            </div>
            <div className="down">
              <Button variant="outlined" size="large" sx={{color:"white", textTransform: "none", display: "flex", alignItems: "center", gap: 1}}>
                <a>
                  <CenterFocusStrongOutlinedIcon fontSize="small" style={{ color: "white" }} />
                  Convert small balances to MX
                </a>
                <a>&gt;</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Drawer to show USD/BTC content */}
      <SwipeableDrawer
        anchor="bottom"
        open={state.bottom}
        onClose={toggleDrawer('bottom', false)}
        onOpen={toggleDrawer('bottom', true)}
      >
        {/* Show dynamic content based on the selected button */}
        <Box
          sx={{ padding: 2 }}
        >
          <Typography variant="h6">Details</Typography>
          <Typography variant="body1" sx={{ marginTop: 2 }}>
            {content} {/* Display the content here */}
          </Typography>
        </Box>
      </SwipeableDrawer>
    </div>
  );
};

export default SpotCardcontainer;
