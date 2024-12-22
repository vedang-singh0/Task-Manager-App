import { useRouter } from 'next/navigation';
import React,{createContext, useEffect, useState,useContext} from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { config } from 'process';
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
        const res=await axios.post(`http://localhost:3000/register`,userState);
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
 



const loginUser = async(e)=>{  
    e.preventDefault();
try{
const res= await axios.post(`http://localhost:3000/login`,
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
    toast.error(error.response.data.message)
}};

const logoutUser = async () =>{
    try {
        const res= await axios.get(`http://localhost:3000/logout`,{
            withCredentials:true,
        });
        toast.success("User logged out successfully");
        router.push("/login");
 
        
    } catch (error) {
        console.log("Error logging out user",error);
        toast.error(error.response.data.message);
        router.push("/login"),
        
    }
}
const getUser= async ()=>{
    setLoading(true)
    try {
        const res=await axios.get(`http://localhost:3000/user`,{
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

 

const handlerUserInput=(name) => (e) => {
    const value = e.target.value;
    setUserState((prevState) => ({
        ...prevState,[name]:value,
    }))
};
const userLoginStatus= async() =>{
    let loggedIn=false;

    try {
const res=await axios.get(`http://localhost:3000/login-Status`,{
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






    return(
        <UserContext.Provider value ={{
            registerUser,userState,handlerUserInput,loginUser,logoutUser,
        }}>
            {children}
        </UserContext.Provider>
    );
};
export const useUserContext = () => {
    
    return useContext(UserContext);
};


