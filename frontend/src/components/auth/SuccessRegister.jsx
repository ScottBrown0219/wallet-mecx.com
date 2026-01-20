import React, { useState, memo, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./styles.css";

const SuccessRegister = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const email = searchParams.get("email");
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      const result = await confirm(formData.email, formData.code);
      if (result.success) {
        navigate(result.redirectTo);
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
    <div className="register-container-verify">
      <h1 className="login-header">Account Successfully Verified</h1>

      <p className="login-form-p">
        <span onClick={() => navigate("/login")} className="register-link">
          Login here
        </span>
      </p>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default memo(SuccessRegister);
