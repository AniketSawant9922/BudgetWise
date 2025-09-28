"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/LoginPage.css";

export default function LoginPage() {
  const [loginType, setLoginType] = useState("USER");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleToggleLoginType = () => {
    setLoginType(loginType === "USER" ? "ADMIN" : "USER");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Attempting login with:', formData);
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();
      const authHeader = response.headers.get('Authorization');
      console.log('Login response status:', response.status);
      console.log('Authorization header:', authHeader);
      
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      console.log('Login successful:', data);
      
      // Store user data in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('userRole', data.role);
      localStorage.setItem('userName', data.name);
      localStorage.setItem('userEmail', data.email);
      
      // Slightly longer delay so you can inspect the Network entry before redirect
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 3000);
    } catch (error) {
      console.error('Login error:', error);
      alert(error.message || 'Failed to login. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="container-fluid h-100">
        <div className="row h-100">
          {/* Left Side - Branding */}
          <div className="col-lg-6 col-md-5 d-none d-md-flex left-panel">
            <div className="brand-content">
              <div className="brand-logo">
                <span className="logo-icon">💰</span>
                <h1 className="brand-name">BudgetWise</h1>
              </div>
              <div className="welcome-text">
                <h2>Welcome to BudgetWise</h2>
                <p>Manage your finances with ease.</p>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="col-lg-6 col-md-7 col-12 right-panel">
            <div className="login-form-container">
              <div className="mobile-brand d-md-none">
                <span className="logo-icon">💰</span>
                <h3>BudgetWise</h3>
              </div>

              <div className="login-form-wrapper">
                <h2 className="login-title">Login</h2>

                <div className="login-type-section">
                  <span className="login-as-text">Login as:</span>
                  <button
                    type="button"
                    className={`btn login-type-btn ${
                      loginType === "USER" ? "btn-user" : "btn-admin"
                    }`}
                    onClick={handleToggleLoginType}
                  >
                    {loginType}
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                  <div className="form-group">
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-login">
                    Login
                  </button>
                </form>

                <div className="register-link">
                  <span>New User? </span>
                  <Link to="/register" className="register-text">
                    Register
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
