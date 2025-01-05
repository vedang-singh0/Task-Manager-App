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



//backend
export const userLoginStatus = asyncHandler(async (req, res) => {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message: "Not authorized, please login!"});
    }
    //verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if(decoded){
        return res.status(200).json(true);
    }
    else{
        return res.status(401).json(false);
    }
});