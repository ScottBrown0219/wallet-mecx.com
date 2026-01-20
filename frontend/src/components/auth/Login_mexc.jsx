import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useAuth } from "../../contexts/AuthContext";
import {
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Container,
  Box,
  Typography,
  IconButton,
  Tabs,
  Tab,
  MenuItem,
  InputAdornment,
  Divider ,
} from "@mui/material";
import {
  Email,
  Lock,
  QrCode,
  Phone,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
// import GoogleIcon from "../../assets/google.svg"; // Replace with actual icons
// import AppleIcon from "../../assets/apple.svg";
// import MetaMaskIcon from "../../assets/metamask.svg";
// import TelegramIcon from "../../assets/telegram.svg";
import { Google, Apple, Telegram } from "@mui/icons-material";
import "./Login_mexc.css";
import { Center } from "@chakra-ui/react";

const Login_mexc = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [captchaErr, setCaptchaError] = useState(null);
  const [token, setToken] = useState(null);
  const [stayLoggedIn, setStayLoggedIn] = useState(false);
  const captchaRef = useRef(null);
  const [tabValue, setTabValue] = useState(0);
  const [countryCode, setCountryCode] = useState("+1");
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  const [showPassword, setShowPassword] = useState(false);
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setCaptchaError(null);

    if (!token) {
      setCaptchaError("Please complete the captcha");
      setIsLoading(false);
      return;
    }

    try {
      const result = await login(formData.email, formData.password);
      if (result) {
        navigate(`/verify?email=${formData.email}`);
      } else {
        setError(result.message || "Login failed");
      }
    } catch (err) {
      setError("An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Container style={{ maxWidth:"60rem", borderRadius: "2rem" }} sx={{ backgroundColor: "#0f131c", }} className="login-container">
      <div className="login-mex">
        <Box className="login-box" sx={{ backgroundColor: "", }}>
          <Typography variant="h4" className="login-header" sx={{ justifyContent: "center" }} >
            Log In
          </Typography>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-header">
              <Tabs value={tabValue} onChange={handleTabChange} variant="fullWidth">
                <Tab sx={{ color: "gray" }} label="Email" />
                <Tab sx={{ color: "gray" }} label="Mobile" />
              </Tabs>
              <QrCode sx={{ color: "gray", marginBlock: "auto" }} />
            </div>

            {tabValue === 0 ? (
              <TextField
                fullWidth
                id="email"
                label={<Typography sx={{ color: 'white' }}>Email/Sub-Account*</Typography>}
                variant="outlined"
                // background="white"
                InputProps={{
                  style: { color: "white" },
                  startAdornment: (
                    <InputAdornment position="start" >
                      <Email sx={{ color: "gray" }} />
                    </InputAdornment>
                  ),
                }}
                onChange={handleChange}
                sx={{ backgroundColor: "#535963", borderRadius: "6px" }}
              />
            ) : (
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <TextField
                  select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  variant="outlined"
                  sx={{ width: 100, backgroundColor: "#535963", borderRadius: "6px" }}
                >
                  <MenuItem value="+1">🇺🇸 +1</MenuItem>
                  <MenuItem value="+44">🇬🇧 +44</MenuItem>
                  <MenuItem value="+91">🇮🇳 +91</MenuItem>
                  <MenuItem value="+55">🇧🇷 +55</MenuItem>
                </TextField>
                <TextField
                  fullWidth
                  sx={{
                    flexGrow: 1,
                    backgroundColor: "#535963",
                    borderRadius: "6px",
                    color: "white",
                  }}
                  id="phone"
                  label={<Typography sx={{ color: 'white' }}>Phone Number*</Typography>}
                  variant="outlined"
                  placeholder="Mobile Number"
                  onChange={handleChange}
                  InputProps={{ style: { color: "white" } }}
                />
              </Box>
            )}
            <TextField
              id="password"
              label={<Typography sx={{ color: 'white' }}>Password*</Typography>}
              type={showPassword ? "text" : "password"}
              variant="outlined"
              InputProps={{
                
                style: { color: "white" },
                startAdornment: (
                  <InputAdornment position="start" >
                    <Lock sx={{ color: "#87909f" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility} edge="end">
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              onChange={handleChange}
              sx={{ backgroundColor: "#535963", borderRadius: "6px" }}
            />
            {/* Stay Logged In - SWITCH */}
            <FormControlLabel
              control={
                <Switch
                  checked={stayLoggedIn}
                  onChange={(e) => setStayLoggedIn(e.target.checked)}
                />
              }
              label={
                <Typography className="stay-logged-text">
                  Stay logged in on this device for 5 days
                </Typography>
              }
            />

            {/* hCaptcha */}
            <Box className="captcha-box" sx={{ justifyItems: "center" }}>
              <HCaptcha
                sitekey={process.env.REACT_APP_HCAPTCHA_SITE_KEY}
                onVerify={setToken}
                ref={captchaRef}
              />
              {captchaErr && (
                <Typography sx={{ justifyItems: "center" }} className="error-text">{captchaErr}</Typography>
              )}
            </Box>

            {/* Login Button */}
            <Button
              type="submit"
              className="login-button"
              variant="contained"
              color="primary"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </form>

          {/* Forgot Password */}
          <Typography
            className="forgot-password"
            onClick={() => navigate("/forgot-password")}
            marginTop={"2rem"}
          >
            Forgot Password?
          </Typography>

          {/* Social Login */}
          <Typography className="divider" marginTop={"1rem"}>
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
      <Divider sx={{ flex: 1, backgroundColor: "#3C3F4A" }} />
      <Typography variant="body2" sx={{ marginX: 2, color: "#A0A3B1" }}>
        or log in with
      </Typography>
      <Divider sx={{ flex: 1, backgroundColor: "#3C3F4A" }} />
    </Box>
          </Typography>
          <Box className="social-icons">
            <IconButton>
              <Google sx={{color:"gray"}} />
            </IconButton>
            <IconButton>
              <Apple sx={{color:"gray"}} />
            </IconButton>
            <IconButton>
              <Telegram sx={{color:"gray"}} />
            </IconButton>
          </Box>

          {/* Register */}
          <Typography className="register-text" marginTop={"1rem"}>
            No account yet?{" "}
            <span className="register-link" onClick={() => navigate("/register")}>
              Sign up now!
            </span>
          </Typography>
        </Box>
      </div>
      <div className="login-pic">
        <a>
          <img
            class="SignBanner_banner___1vlP"
            width="340"
            src="https://www.mexc.com/api/file/download/F20250212184644717jNDifrCyKDhl6m"
            alt="mexc"
          />
        </a>
      </div>
    </Container>
  );
};

export default Login_mexc;
