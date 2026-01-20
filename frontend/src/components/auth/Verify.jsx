import React, { useState, memo, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./styles.css";

const Verify = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const email = searchParams.get("email");
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { confirm, error } = useAuth();
  const [formData, setFormData] = useState({
    email: email,
    code: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [token, setToken] = useState(null);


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
    if (isAuthenticated) {
      const from = location.state?.from || "/";
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      const result = await confirm(formData.email, formData.code);
      if (result.success) {
        const from = location.state?.from || "/";
        navigate(from, { replace: true });
      }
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
      <div className="register-container-verify">
        <h1 className="login-header">Verify E-mail</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Code:</label>
            <input
              type="text"
              id="code"
              placeholder="Six digit code"
              value={formData.code}
              onChange={handleChange}
              maxLength="6"
              required
              className="form-input"
            />
          </div>

          <button type="submit" className="register-button" disabled={isLoading}>
            {isLoading ? "Confirming..." : "Confirm"}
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

    </div>
  );
};

export default memo(Verify);
