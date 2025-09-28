"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/RegisterPage.css";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting form data:', formData);
    try {
      const requestBody = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role.toUpperCase(),
      };
      console.log('Sending request with body:', requestBody);
      
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        const data = await response.json();
        // Do NOT auto-login on register. Prompt and redirect to login page.
        alert(data.message || 'Registered successfully. Please login.');
        window.location.href = '/login';
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <div className="register-container">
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
                <h2>Join BudgetWise Today</h2>
                <p>Start your journey to better financial management.</p>
              </div>
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className="col-lg-6 col-md-7 col-sm-12 right-panel">
            <div className="form-container">
              <h2 className="form-title">Create Account</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="role" className="form-label">Role</label>
                  <select
                    className="form-select"
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100 mb-3">
                  Register
                </button>
                <div className="text-center">
                  <p>
                    Already have an account?{" "}
                    <Link to="/login" className="login-link">
                      Login here
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );}