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

console.log("User logged in status",loggedIn);





useEffect(() => {
    if(userLoginStatus()){
        getUser();
    }
    
    
},[user]);