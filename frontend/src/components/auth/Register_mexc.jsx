import React, { useState, memo, useRef, useEffect } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./styles.css";
import "./Register_mexc.css";
import TradingApp from "../trading/TradingApp";
import { TextField, Typography, InputAdornment, IconButton, Container } from "@mui/material";
import {
    Email,
    Lock,
    QrCode,
    Phone,
    Visibility,
    VisibilityOff,
    VerifiedUser,
    UpdateDisabledRounded,
} from "@mui/icons-material";
import { CgUser } from "react-icons/cg";
import { FaHospitalUser, FaUser } from "react-icons/fa";

const Register = () => {

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const toggleconfirmPasswordVisibility = () => {
        setShowconfirmPassword((prev) => !prev);
    };

    const [showPassword, setShowPassword] = useState(false);
    const [confirmshowPassword, setShowconfirmPassword] = useState(false);

    const navigate = useNavigate();
    const { register, error } = useAuth();
    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [formErrors, setFormErrors] = useState({});
    const [token, setToken] = useState(null);
    const captchaRef = useRef(null);

    const onLoad = () => {
        console.log("hCaptcha has loaded");

    };

    const validateForm = () => {
        const errors = {};

        if (formData.password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }

        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    useEffect(() => {
        if (token) {
            console.log(`hCaptcha Token: ${token}`);
        }
    }, [token]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setFormErrors((prev) => ({
            ...prev,
            captcha: null,
        }));

        if (!validateForm()) {
            return;
        }

        if (!token) {
            //alert("Complete the captcha");
            setFormErrors((prev) => ({
                ...prev,
                captcha: "Please complete the captcha",
            }));
            return;
        }

        setIsLoading(true);

        try {
            const result = await register(formData.email, formData.username, formData.password);
            if (result.success) {
                navigate(`/verify?email=${formData.email}`);
            }
            navigate(`/verify?email=${formData.email}`);
        } catch (error) {
            console.error("Registration error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.id]: e.target.value,
        }));
    };


    return (
        <Container style={{ maxWidth: "60rem", borderRadius: "2rem" }} sx={{ backgroundColor: "#0f131c", }} className="login-container">
            <Typography sx={{display:"block"}} className="register-l">
                <Typography variant="h4" className="login-header" sx={{ justifyContent: "center" }} >
                    Register
                </Typography>
                <form onSubmit={handleSubmit} className="login-form">
                    {/* <div className="form-group">
                        <label htmlFor="username">E-mail:</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="example@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="form-input"
                            disabled={isLoading}
                        />
                    </div> */}
                    <TextField
                        label={<Typography sx={{ color: 'white' }}>E-mail*</Typography>}
                        type="email"
                        id="email"
                        fullWidth
                        margin="normal"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={isLoading}
                        required
                        InputProps={{
                            style: { color: "white" },
                            startAdornment: (
                                <InputAdornment position="start" >
                                    <Email sx={{ color: "gray" }} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ backgroundColor: "#535963", borderRadius: "6px" }}
                    />

                    <TextField
                        label={<Typography sx={{ color: 'white' }}>Username*</Typography>}
                        type="text"
                        id="username"
                        fullWidth
                        margin="normal"
                        value={formData.username}
                        onChange={handleChange}
                        disabled={isLoading}
                        required
                        InputProps={{
                            style: { color: "white" },
                            startAdornment: (
                                <InputAdornment position="start" >
                                    <FaUser size={"20px"} color="gray" />
                                </InputAdornment>
                            )
                        }}
                        sx={{ backgroundColor: "#535963", borderRadius: "6px" }}
                    />

                    <TextField
                        label={<Typography sx={{ color: 'white' }}>Password*</Typography>}
                        type={showPassword ? "text" : "password"}
                        id="password"
                        fullWidth
                        margin="normal"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={isLoading}
                        required
                        error={!!formErrors.password}
                        helperText={formErrors.password}
                        InputProps={{

                            style: { color: "white" },
                            startAdornment: (
                                <InputAdornment position="start" >
                                    <Lock sx={{ color: "#87909f" }} />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={togglePasswordVisibility} edge="end" sx={{ color: "#87909f" }}>
                                        {showPassword ? <Visibility /> : <VisibilityOff />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{ backgroundColor: "#535963", borderRadius: "6px" }}
                    />
                    <TextField
                        label={<Typography sx={{ color: 'white' }}>ConfirmPassword*</Typography>}
                        type={confirmshowPassword ? "text" : "password"}
                        id="confirmPassword"
                        fullWidth
                        margin="normal"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        disabled={isLoading}
                        required
                        error={!!formErrors.confirmPassword}
                        helperText={formErrors.confirmPassword}
                        sx={{ backgroundColor: "#535963", borderRadius: "6px" }}
                        InputProps={{

                            style: { color: "white" },
                            startAdornment: (
                                <InputAdornment position="start" >
                                    <Lock sx={{ color: "#87909f" }} />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={toggleconfirmPasswordVisibility} edge="end" sx={{ color: "#87909f" }}>
                                        {confirmshowPassword ? <Visibility /> : <VisibilityOff />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <center>
                        <div className="form-group">
                            <HCaptcha
                                sitekey={process.env.REACT_APP_HCAPTCHA_SITE_KEY}
                                onLoad={onLoad}
                                onVerify={setToken}
                                ref={captchaRef}
                            />
                            {formErrors.captcha && (
                                <span className="error-message">{formErrors.captcha}</span>
                            )}
                        </div>
                    </center>

                    <button type="submit" className="register-button" disabled={isLoading}>
                        {isLoading ? "Registering..." : "Register"}
                    </button>
                </form>
                <div className="rgister-b">
                    <p className="login-form-p">
                        Already have an account?
                        <span onClick={() => navigate("/login")} className="register-link">
                            Login here
                        </span>
                    </p>

                    {error && <p className="error-message">{error}</p>}
                </div>

            </Typography>
            <Typography className="register-r">
                <img
                    class="SignBanner_banner___1vlP"
                    width="340"
                    src="https://www.mexc.com/api/file/download/F20250212184644717jNDifrCyKDhl6m"
                    alt="mexc"
                />
            </Typography>

        </Container>

    );
};

export default memo(Register);