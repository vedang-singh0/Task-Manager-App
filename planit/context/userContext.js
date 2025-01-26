import { useRouter } from 'next/navigation';
import React,{createContext, useEffect, useState,useContext} from "react";
import toast from 'react-hot-toast';
import axios from 'axios';
import { config } from 'process';
import { verify } from 'crypto';

const UserContext= React.createContext();
 
export const UserContextProvider =({children}) =>{
    
    const serverUrl= "http://localhost:8000"

const router=useRouter(); 

const [user,setUser]= useState({});

const [userState,setUserState]= useState({
    name: "",
    email: "",
    password: "",

});

const [loading,setLoading]= useState(false);

const registerUser = async (e) => {
    e.preventDefault();
    if(!userState.email.includes("@") || !userState.password || userState.password.length<6)
    {
        toast.error("Please enter valid email and password(min 6 characters)");
    return;
    }
    try {
        const res=await axios.post(`${serverUrl}/api/v1/register`,userState);
        console.log("User registered successfully",res.data);
       toast.success("User registered succesfully");
       setUserState({
        name: "",
        email: "",
        password: "",
       });

       router.push("/login");
    
    } catch (error) {
        console.log("Error registering user",error);
        toast.error(error.response.data.message);
        
    }
};
const handlerUserInput=(name) => (e) => {
    const value = e.target.value;
    setUserState((prevState) => ({
        ...prevState,[name]:value,
    }))
};
 
const loginUser = async(e)=>{  
    e.preventDefault();
try{
const res= await axios.post(`${serverUrl}/api/v1/login`,
{email: userState.email, password: userState.password},{withCredentials:true,});

toast.success("User Logged in successfully");

setUserState({
    email:"",
    password:"",


});
router.push("/")
}
catch(error){
    console.log("Error logging in user", error)
    toast.error(error.response?.data?.message)
    
}};

const logoutUser = async () =>{
    try {
        const res= await axios.get(`${serverUrl}/api/v1/logout`,{
            withCredentials:true,
        });
        toast.success("User logged out successfully");
        router.push("/login");
 
        
    } catch (error) {
        console.log("Error logging out user",error);
        toast.error(error.response.data.message);
        router.push("/login")

        
    }
}

const getUser= async ()=>{
    setLoading(true)
    try {
        const res=await axios.get(`${serverUrl}/api/v1/user`,{
            withCredentials:true,
        });
        setUser((prevState)=>{
            return{
                ...prevState,
                ...res.data,
            };
        });
    } catch (error) {
        console.log("Error getting user details",error);
        setLoading(false);
        toast.error(error.response.data.message);
        
    }
}



useEffect(()=> {
  const loginStatusGetUser = async()=>{
    const isLoggedIn = await userLoginStatus();
    console.log("isLoggedIn",isLoggedIn);
    if(isLoggedIn){
        getUser();
    }
   };
   loginStatusGetUser();
    },[]);
    

const userLoginStatus= async() =>{
    let loggedIn=false;

    try {
const res=await axios.get(`${serverUrl}/api/v1/login-status`,{
    withCredentials:true,
});
        loggedIn=!!res.data;
        setLoading(false);
        if(!loggedIn){
            router.push("/login");
        }
    } catch (error) {
        console.log("Error getting user login status",error)
        
       
    }
    console.log("User logged in status",loggedIn);
    return loggedIn;   
};

const updateUser = async(e,data) =>{
    e.preventDefault();
   setLoading(true);    

   try {
    const res = await axios.patch(`${serverUrl}/api/v1/user`,data,{
withCredentials:true,
    });
    setUser((prevState)=>{
        return{
            ...prevState,
            ...res.data,
        };
    });
    toast.success("User updated successfully");
    setLoading(false);
   } catch (error) {
    console.log("Error updating user details",error);
    setLoading(false);
    toast.error(error.response.data.message);

    
   }
}

const emailVerification = async() =>{
    setLoading(true);
    try {
        const res = await axios.post(`${serverUrl}/api/v1/verify-email`,{},{
            withCredentials:true,
        });
        
        toast.success("Email sent Successfully");
    } catch (error) {
        console.log("Error sending email verification",error);
        setLoading(false);
        toast.error(error.response.data.message);
    }
}

const verifyUser = async (token) => {
 

  setLoading(true);
  try {
    const res = await axios.post(`${serverUrl}/api/v1/verify-user/${token}`, {}, {
      withCredentials: true,
    });
    toast.success("User verified successfully");
    getUser();
    setLoading(false);
    router.push("/");
  } catch (error) {
    console.error("Error verifying user:", error);
    toast.error(error.response?.data?.message || "Verification failed");
    setLoading(false);
  }
};

const forgotPasswordEmail = async (email) => {
    setLoading(true);
    try {
        const res= await axios.post(`${serverUrl}/api/v1/forgot-password`,{
            email,
        },
    {
        withCredentials:true,
    });
    toast.success("Please,Check you Email to change password!");
    setLoading(false);

   
    } catch (error) {
        console.log("Error sending forgot password email",error);
        toast.error(error.response.data.message);
        setLoading(false);
    }
};

const resetPassword = async(token,password)=>{
    setLoading(true);


    try {
        const res= await axios.post(`${serverUrl}/api/v1/reset-password/${token}`,{
            password,
        },
    {
        withCredentials:true,
    });

    toast.success("Password reset successfully");
    setLoading(false);

    router.push("/login");
    } catch (error) {
        console.log("Error resetting password",error);
        toast.error(error.response.data.message);
        setLoading(false);
        
    }

};


const changePassword = async(currentPassword,newPassword)=>{
    setLoading(true);

    try {
         const res= await axios.patch(`${serverUrl}/api/v1/change-password`,{currentPassword,newPassword},{
            withCredentials:true,
         });
        toast.success("Password changed successfully");
        setLoading(false);
    } catch (error) {
        
        console.log("Error changing password",error);
        toast.error("Invalid Current password");
        setLoading(false);
    }
}



    return(
        <UserContext.Provider value ={{
            registerUser,
            userState,
            handlerUserInput,
            loginUser,
            logoutUser,
            userLoginStatus,
            user,
            updateUser,
            emailVerification,
            verifyUser,
            forgotPasswordEmail,
            resetPassword,
            changePassword,
        }}>
            {children}
        </UserContext.Provider>
    );
};
export const useUserContext = () => {
    
    return useContext(UserContext);
};


