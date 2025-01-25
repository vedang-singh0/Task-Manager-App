"use client";
import { useUserContext } from "@/context/userContext";
import React from "react";
 
interface Props{
    params:{
        verificationToken: string ;
    }
}

function page({params}:Props){
    const{verificationToken}= params;
    const { verifyUser } = useUserContext();
    return (
        <div className="planit-page bg-gradient-to-r from-blue-50 to-green-50 flex items-center justify-center h-screen">
        <div className="glass-container flex flex-col justify-center items-center gap-[1rem] p-8 rounded-lg shadow-lg">
          <h1 className="bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent text-[2rem] font-bold">
            Verify your Account
          </h1>
          <button className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white text-lg font-semibold shadow-md hover:from-blue-600 hover:to-green-600 transition-all duration-300"
          onClick={()=>{
            verifyUser(verificationToken);
          }}
          >
            Verify Now
          </button>
        </div>
      </div>
      
      );
      
}
export default page; 
