import React, { useState, memo, useRef, useEffect } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./styles.css";
import TradingApp from "../trading/TradingApp";

const Register = () => {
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

    if(!token){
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
    <div className="register-container">
      <h1 className="login-header">Register</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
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
        </div>

        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={formData.username}
            placeholder="Type your username..."
            onChange={handleChange}
            required
            className="form-input"
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Type your password..."
            required
            className="form-input"
            disabled={isLoading}
          />
          {formErrors.password && (
            <span className="error-message">{formErrors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password:</label>
          <input
            type="password"
            id="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password..."
            required
            className="form-input"
            disabled={isLoading}
          />
          {formErrors.confirmPassword && (
            <span className="error-message">{formErrors.confirmPassword}</span>
          )}
        </div>

        <center>
          <div className="form-group">
            <HCaptcha
              sitekey={ process.env.REACT_APP_HCAPTCHA_SITE_KEY }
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

      <p className="login-form-p">
        Already have an account?
        <span onClick={() => navigate("/login")} className="register-link">
          Login here
        </span>
      </p>

      {error && <p className="error-message">{error}</p>}
    </div>
    
  );
};

export default memo(Register);