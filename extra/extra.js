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






//emailkVerification.handlebars
<h1 style="font-family: Arial, sans-serif;">Hello, {{name}}!</h1>
<p style="font-family: Arial, sans-serif;">Please click the link below to verify your email:</p>
<a href="{{link}}" style="color: #007bff;">Verify Email</a>



<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 0;
            background-color: #f4f4f9;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: #fff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .color-primary {
            color: #4CAF50; /* Adjust the primary color as needed */
        }
        .btn-link {
            display: inline-block;
            background-color: #4CAF50;
            color: #fff;
            text-decoration: none;
            padding: 10px 20px;
            margin: 20px 0;
            border-radius: 5px;
            font-size: 16px;
        }
        .btn-link:hover {
            background-color: #45a049;
        }
        hr {
            border: 0;
            border-top: 1px solid #ccc;
            margin: 20px 0;
        }
        p {
            margin: 15px 0;
        }
        small {
            font-size: 0.9rem;
            color: #555;
        }
    </style>
</head>
<body>
    <div class="container">
        <img src="" alt="Logo" style="max-width: 150px; margin-bottom: 20px;">
        <h2 class="color-primary">{{subject}}</h2>
        <hr />
        <p>Hello {{name}},</p>
        <p>Please use the URL below to verify your account. This link is valid for 24 hours:</p>
        <a href="{{link}}" class="btn-link">Verify Account</a>
        <p>
            If you didn't create an account, you can ignore this email.
        </p>
        <hr />
        <p>Regards,</p>
        <p>Team <b>Plan-IT</b></p>
       
    </div>
</body>
</html>
