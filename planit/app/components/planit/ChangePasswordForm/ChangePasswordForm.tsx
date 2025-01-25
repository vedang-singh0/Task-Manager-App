"use client";

import { useUserContext } from "@/context/userContext";
import React, { useState, useEffect, use } from "react";

function ChangePasswordForm() {
  const { changePassword } = useUserContext();
const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const[showPassword, setShowPassword] = useState(false);

  const currentPasswordChange = (e: any) => {
    setCurrentPassword(e.target.value);
  };

  const newPasswordChange = (e: any) => {
    setNewPassword(e.target.value);
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    changePassword(currentPassword, newPassword);

    setCurrentPassword("");
    setNewPassword("");
  };

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false );
  }, []);
    

  return (
    <div className={`forgot-password-container ${isMounted ? "visible" : "hidden"}`}>
      <div className="forgot-password-card">
      
       

        <form
        className="px-10 py-14 rounded-lg bg-white max-w-[520px] w-full shadow-lg relative animate-fadeIn"
      >
        <div className="relative z-10">
          <h1 className="mb-4 text-center text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-green-700">
            Reset Your Password!
          </h1>
          <div className="relative mt-6 flex flex-col">
            <label htmlFor="password" className="mb-2 text-gray-700 font-medium">
              Current Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={currentPassword}
              onChange={currentPasswordChange}
              id="password"
              name="password"
              placeholder="Enter current password"
              className="px-4 py-3 border-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button
              className="absolute p-1 right-4 top-[43%] text-xl text-gray-500"
              onClick={togglePassword}
              type="button"
            >
              {showPassword ? (
                <i className="fas fa-eye"></i>
              ) : (
                <i className="fas fa-eye-slash"></i>
              )}
            </button>
          </div>
          <div className="relative mt-6 flex flex-col">
            <label htmlFor="confirmPassword" className="mb-2 text-gray-700 font-medium">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={newPasswordChange}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              className="px-4 py-3 border-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
             <button
              className="absolute p-1 right-4 top-[43%] text-xl text-gray-500"
              onClick={togglePassword}
              type="button"
            >
              {showPassword ? (
                <i className="fas fa-eye"></i>
              ) : (
                <i className="fas fa-eye-slash"></i>
              )}
            </button>
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 rounded-md text-lg font-semibold hover:from-blue-500 hover:to-green-500 transition-all"
            onClick={handleSubmit}
          >
            Change Password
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

export default ChangePasswordForm;
