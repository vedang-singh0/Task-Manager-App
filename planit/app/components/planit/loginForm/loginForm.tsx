"use client"
import { useUserContext } from "@/context/userContext";
 import React from "react";
  function LoginForm(){
    const{loginUser,userState,handlerUserInput}= useUserContext();

  const{name,email,password}=userState;
  const[showPassword,setShowPassword]=React.useState(false);
  const togglerPassword=()=> setShowPassword(!showPassword);
  return (<form className= "m-[2rem] px-10 py-14 rounded-lg bg-black w-full max-w-[520px]">
    <div className="relative z-10">
        <h1 className = "mb-2 text-center text-[1.35rem] font-medium text-[#999]">
Login to Your Account

        </h1>
        
        <p  className=" relative z-10 px-[12rem] text-centre text-[#999] text-[14px]">  Welcome!</p>
       
        <div className=" mt-[1rem] flex flex-col">
            <label htmlFor="email" className="mb-1 text-[#999]">
                Email
            </label>
            <input type="text" 
            id="email"
            value={email}
            onChange={(e)=> handlerUserInput("email")(e)}
            name="email"
            className="px-4 py-3 border-[2px] rounded-md outline-[#2ECC71] text-gray-800"
            placeholder="Write you email"
            />
        </div>
        <div className="relative mt-[1rem] flex flex-col">
            <label htmlFor="password" className="mb-1 text-[#999]">
                Password
            </label>
            <input type={showPassword?"text":"password"} 
            id="password"
            value={password}
            onChange={(e)=> handlerUserInput("password")(e)}
            name="password"
            className="px-4 py-3 border-[2px] rounded-md outline-[#2ECC71] text-gray-800"
            placeholder="Enter Password"
            
            />
            <button  type="button" className="absolute p-1 right-4 top-[20%] text-22px text-[#999]">
            {showPassword?(<i className="fas fa-eye" onClick={togglerPassword}></i>):(<i className="fas fa-eye-slash" onClick={togglerPassword}></i>)}
            </button>
            <div className ="mt-4 flex justify-end">
                <a href="/forgot-password"
                className= "font-bold text-[#2ECC71] text-[14px] hover:text-[#7263F3]">Forgot password?</a>

            </div>
            <div className = "flex">
                <button 
                type="submit"
                disabled={ !email || !password}
                onClick={loginUser}
                className="mt-[1.5rem] flex-1 px-4 py-3 font-bold bg-[#2ECC71] text-white rounded-md hover:bg-[#1abc9c] transition-colors">
                    Login now!
                </button>

            </div>
        </div>
        <div className="relative mt-[1rem]">
        <p className="mb-8 px-[6rem] text-centre text-[#999] text-[14px]">Login now.{" "}
            <a href="/register" className ="font-bold text-[#2ECC71] hover:text-[#7263F3] transition-all duration-300">
                Don't have an Account?
            </a>
        </p>
    </div>
    

    </div>

  </form>
  );
  }   
  export default LoginForm;


 