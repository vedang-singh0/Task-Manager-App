"use client";

import { useUserContext } from "@/context/userContext";
import React, { useState } from "react";
import toast from "react-hot-toast";
interface Props{
    params:
    {
resetToken:string;
    };
}

function page({ params: { resetToken } }: Props): JSX.Element {
    const{resetPassword}=useUserContext();
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handlePasswordChange = (e: any) => {
    setPassword(e.target.value);
  };

  const handleConfirmPasswordChange = (e: any) => {
    setConfirmPassword(e.target.value);
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e:any)=>{
    e.preventDefault();
   if(password!=confirmPassword){
    toast.error("Password do not match!");
    return;
   }
   resetPassword(resetToken,password);
  };

  return (
    <main className="w-full h-screen flex justify-center items-center bg-gradient-to-r from-blue-500 to-green-500">
      <form
        className="px-10 py-14 rounded-lg bg-white max-w-[520px] w-full shadow-lg relative animate-fadeIn"
      >
        <div className="relative z-10">
          <h1 className="mb-4 text-center text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-green-700">
            Reset Your Password!
          </h1>
          <div className="relative mt-6 flex flex-col">
            <label htmlFor="password" className="mb-2 text-gray-700 font-medium">
              New Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={handlePasswordChange}
              id="password"
              name="password"
              placeholder="Enter new password"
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
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              className="px-4 py-3 border-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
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
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </main>
  );
}

export default page;
