"use client";
import React from "react";

function Base() {
  return (
    <form className="m-[8rem] px-10 py-14 rounded-lg bg-white w-full max-w-[520px] shadow-xl">
      <div className="relative z-10">
        {/* Title */}
        <h1 className="text-center text-[3rem] font-extrabold bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent mb-[2rem] animate__animated animate__fadeIn">
          Plan-IT
        </h1>

        {/* Register Link */}
        <div className="mb-[1.5rem]">
          <p className="text-center text-[#555] text-[14px]">
            Already have an Account?{" "}
            <a
              href="/login"
              className="font-bold text-[#2ECC71] hover:text-[#7263F3] transition-all duration-300"
            >
              Login
            </a>
          </p>
        </div>

        {/* Section for Register Link */}
        <div className="mt-[2rem] text-center text-[#555] text-[14px] animate__animated animate__fadeIn">
          <p className="mb-[2rem]">
            Create an account and start your journey!{" "}
            <a
              href="/register"
              className="font-bold text-[#2ECC71] hover:text-[#7263F3] transition-all duration-300"
            >
              Register here
            </a>
          </p>
        </div>
      </div>

      {/* Animations and Styles */}
      <style jsx>{`
        /* Improved Layout */
        .relative {
          position: relative;
        }

        /* Fade In Animation */
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate__fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }

        /* Text styles */
        h1 {
          font-size: 3rem;
          font-weight: 800; /* Extra bold font weight */
        }

        p {
          font-size: 14px;
          color: #555;
        }

        a {
          text-decoration: none;
          transition: all 0.3s ease;
        }

        a:hover {
          color: #7263f3;
        }

        /* Background Gradient for Body */
        body {
          background: linear-gradient(45deg, #3b82f6, #10b981); /* Blue to Green */
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          padding: 0;
        }

        /* Main Form Container */
        form {
          background: white;
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 400px;
          text-align: center;
        }
      `}</style>
    </form>
  );
}

export default Base;
