"use client";
import { useUserContext } from "@/context/userContext";
import React from "react";

function YourComponent() {
  const { registerUser, userState, handlerUserInput } = useUserContext();
  const { name, email, password } = userState;
  const [showPassword, setShowPassword] = React.useState(false);
  const togglerPassword = () => setShowPassword(!showPassword);

  return (
    <form className="m-[2rem] px-10 py-14 rounded-lg bg-black w-full max-w-[520px] your-form">
      <div className="relative z-10">
        <h1 className="mb-2 text-center text-[1.35rem] font-medium text-[#999] your-form-header">
          Create an Account
        </h1>

        <p className="relative z-10 px-[12rem] text-center text-[#999] text-[14px]">
          Welcome!
        </p>

        <div className="mt-[1rem] flex flex-col">
          <label htmlFor="name" className="mb-1 text-[#999]">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => handlerUserInput("name")(e)}
            name="name"
            className="px-4 py-3 border-[2px] rounded-md outline-[#2ECC71] text-gray-800 input-field"
            placeholder="Enter your name"
          />
        </div>

        <div className="mt-[1rem] flex flex-col">
          <label htmlFor="email" className="mb-1 text-[#999]">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => handlerUserInput("email")(e)}
            name="email"
            className="px-4 py-3 border-[2px] rounded-md outline-[#2ECC71] text-gray-800 input-field"
            placeholder="Enter your email"
          />
        </div>

        <div className="relative mt-[1rem] flex flex-col">
          <label htmlFor="password" className="mb-1 text-[#999]">
            Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            value={password}
            onChange={(e) => handlerUserInput("password")(e)}
            name="password"
            className="px-4 py-3 border-[2px] rounded-md outline-[#2ECC71] text-gray-800 input-field"
            placeholder="Enter Password"
          />
          <button
            type="button"
            className="absolute p-1 right-4 top-[20%] text-22px text-[#999] password-toggle"
            onClick={togglerPassword}
          >
            {showPassword ? (
              <i className="fas fa-eye"></i>
            ) : (
              <i className="fas fa-eye-slash"></i>
            )}
          </button>
          <div className="mt-4 flex justify-end">
            <a
              href="/forgot-password"
              className="font-bold text-[#2ECC71] text-[14px] hover:text-[#7263F3] transition-colors"
            >
              Forgot password?
            </a>
          </div>
          <div className="flex">
            <button
              type="submit"
              disabled={!name || !email || !password}
              onClick={registerUser}
              className="mt-[1.5rem] flex-1 px-4 py-3 font-bold bg-[#2ECC71] text-white rounded-md hover:bg-[#1abc9c] transition-colors submit-button"
            >
              Submit
            </button>
          </div>
        </div>

        <div className="relative mt-[1rem]">
          <p className="mb-8 px-[6rem] text-center text-[#999] text-[14px]">
          Already have an Account.{" "}
            <a
              href="/login"
              className="font-bold text-[#2ECC71] hover:text-[#7263F3] transition-all duration-300 register-link"
            >
              Login now
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        /* Add animation to the form */
        .your-form {
          opacity: 0;
          animation: fadeIn 1s forwards;
        }

        /* Fade In animation */
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(-30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Input field animation */
        .input-field {
          opacity: 0;
          animation: fadeInInput 0.5s ease-out forwards;
          animation-delay: 0.3s;
        }

        @keyframes fadeInInput {
          0% {
            opacity: 0;
            transform: translateX(-20px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Submit Button animation */
        .submit-button {
          opacity: 0;
          animation: fadeInButton 0.5s ease-out forwards;
          animation-delay: 0.7s;
        }

        @keyframes fadeInButton {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Password field toggle button animation */
        .password-toggle {
          opacity: 0;
          animation: fadeInToggle 0.5s ease-out forwards;
          animation-delay: 0.5s;
        }

        @keyframes fadeInToggle {
          0% {
            opacity: 0;
            transform: translateX(20px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Register link animation */
        .register-link {
          opacity: 0;
          animation: fadeInLink 0.5s ease-out forwards;
          animation-delay: 1s;
        }

        @keyframes fadeInLink {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </form>
  );
}

export default YourComponent;
