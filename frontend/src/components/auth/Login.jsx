import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useAuth } from "../../contexts/AuthContext";
import "./styles.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [captchaerr, setCaptchaError] = useState(null)
  const [token, setToken] = useState(null);
  const captchaRef = useRef(null);
  
  const onLoad = () => {
    console.log("hCaptcha has loaded");
  };


  useEffect(() => {
    if (token) {
      console.log(`hCaptcha Token: ${token}`);
    }
  }, [token]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setCaptchaError(null);

    if(!token){
      setCaptchaError("Please complete the captcha")
      setIsLoading(false);
      return;
    }

    try {
      const result = await login(formData.email, formData.password);
      if (result) {
        navigate(`/verify?email=${formData.email}`);
        // const from = location.state?.from || "/dashboard";
        // navigate(from, { replace: true });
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
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  // If already authenticated and waiting for navigation
  if (isAuthenticated) {
    return <div>Redirecting...</div>;
  }

  return (
    <div className="login-container">
      <h1 className="login-header">Login</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="email">E-mail:</label>
          <input
            type="text"
            id="email"
            value={formData.email}
            placeholder="example@example.com"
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
            placeholder="Type your password..."
            onChange={handleChange}
            required
            className="form-input"
            disabled={isLoading}
          />
        </div>

        <center>
          <div className="form-group">
            <HCaptcha
              sitekey={ process.env.REACT_APP_HCAPTCHA_SITE_KEY }
              onLoad={onLoad}
              onVerify={setToken}
              ref={captchaRef}
            />
            {captchaerr && <p className="error-message">{captchaerr}</p>}
          </div>
        </center>

        <button type="submit" className="login-button" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="login-form-p">
        Don't have an account?
        <span onClick={() => navigate("/register")} className="register-link">
          Register
        </span>
      </p>

      {error && <p className="error-message">{error}</p>}
    </div>
    
  );
};

export default Login;