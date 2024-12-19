"use client"
 import React from "react";
 function base(){
     
    return<form className= "m-[8rem] px-10 py-14 rounded-lg bg-black w-full max-w-[520px]">
          <div className="relative mt-[1rem]">
        <p className="mb-8 px-[9rem] text-centre text-[#999] text-[14px]">Create an Account!{" "}
            <a href="/register" className =" px-[1rem] font-bold text-[#2ECC71] hover:text-[#7263F3] transition-all duration-300">
                Register here
            </a>
        </p>
    </div>
     <div className="relative z-10">
     <div className="relative mt-[1rem]">
        <p className="mb-8 px-[8rem] text-centre text-[#999] text-[14px]">Already have an Account?{" "}
            <a href="/login" className =" px-[4rem] font-bold text-[#2ECC71] hover:text-[#7263F3] transition-all duration-300">
                Login 
            </a>
        </p>
    </div>
  
     </div>
</form>

 }
 export default base;