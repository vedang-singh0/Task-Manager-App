"use client";

import { useUserContext } from "@/context/userContext";
import React, { useState, useEffect } from "react";

function ForgotPasswordForm() {
  const { forgotPasswordEmail } = useUserContext();
  const [email, setEmail] = useState("");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Trigger animation after mounting
    setIsMounted(true);
  }, []);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    forgotPasswordEmail(email);

    
  };

  return (
    <div className={`forgot-password-container ${isMounted ? "visible" : "hidden"}`}>
      <div className="forgot-password-card">
        <h1 className="forgot-password-header">Reset Your Password</h1>
        <p className="forgot-password-subheader">
          Enter your email to receive a password reset link.
        </p>

        <form onSubmit={handleSubmit} className="forgot-password-form">
          <div className="input-group">
            <label htmlFor="email" className="input-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Enter your email"
              className="input-field"
              required
            />
          </div>
          <div className="submit-group">
            <button type="submit" className="submit-button">
              Send Reset Link
            </button>
          </div>
        </form>

        <div className="login-link">
          <p>
            Remembered your password?{" "}
            <a href="/login" className="login-link-text">
              Login here
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        /* Global Styles */
        body {
          font-family: 'Arial', sans-serif;
          margin: 0;
          padding: 0;
          background: linear-gradient(45deg, #3b82f6, #10b981);
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          overflow: hidden;
        }

        /* Forgot Password Container */
        .forgot-password-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          width: 100%;
          opacity: 0;
          transform: translateY(-20px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .forgot-password-container.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .forgot-password-container.hidden {
          opacity: 0;
          transform: translateY(-20px);
        }

        /* Forgot Password Card */
        .forgot-password-card {
          background-color: white;
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 500px;
          text-align: center;
        }

        /* Header with Gradient Text */
        .forgot-password-header {
          font-size: 2rem;
          background: linear-gradient(to right, #3b82f6, #10b981);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          margin-bottom: 20px;
          font-weight: bold;
        }

        /* Subheader */
        .forgot-password-subheader {
          color: #555;
          font-size: 1rem;
          margin-bottom: 30px;
        }

        /* Form Styling */
        .forgot-password-form {
          display: flex;
          flex-direction: column;
        }

        /* Input Group */
        .input-group {
          margin-bottom: 20px;
        }

        /* Input Label */
        .input-label {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 8px;
          display: block;
          text-align: left;
        }

        /* Input Field */
        .input-field {
          padding: 12px;
          font-size: 1rem;
          border: 2px solid #3b82f6;
          border-radius: 8px;
          outline: none;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .input-field:focus {
          border-color: #10b981;
          box-shadow: 0 0 5px rgba(16, 185, 129, 0.5);
        }

        /* Submit Button */
        .submit-button {
          background: linear-gradient(45deg, #3b82f6, #10b981);
          color: white;
          font-weight: bold;
          padding: 14px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s ease;
          font-size: 1.1rem;
        }

        .submit-button:hover {
          background: linear-gradient(45deg, #10b981, #3b82f6);
        }

        /* Login Link */
        .login-link {
          margin-top: 20px;
        }

        .login-link-text {
          color: #10b981;
          text-decoration: none;
          font-weight: bold;
        }

        .login-link-text:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}

export default ForgotPasswordForm;
