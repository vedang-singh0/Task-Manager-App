
import asyncHandler from 'express-async-handler';
import User from '../../models/auth/userModel.js';
import generateToken from '../../helpers/generateToken.js';
import bcrypt from 'bcrypt';

export const registerUser = asyncHandler(async (_req, res) => {

const{ name, email, password} = _req.body;

if(!name || !email || !password){
    return res.status(400).json({message: "All fields are required"});
    
}

if(password.length < 6){

    return res.status(400).json({message: "Password must be at least 6 characters"});
}

const userExists= await User.findOne({email});

if(userExists){
    return res.status(400).json({message: "User already exists"});
}
const user = await User.create({
    name,
    email,
    password,
});


//generate token with user id

const token= generateToken(user._id);

//send back user and token in the response to client

res.cookie("token", token, {
    path: "/",
    httpOnly: true,
    maxAge: 30 * 24 * 60 * 60 * 1000, //30 days
    sameSite: true,
    secure: true,
});





if(user){
   const {_id, name, email, role, photo, bio, isVerified} = user;
    return res.status(201).json({ _id, name, email, role, photo, bio, isVerified, token,});
}
else{
   return res.status(400).json({message: "Invalid user data"});   
}
});
//user login
export const loginUser = asyncHandler(async (_req, res) => {

    const {email, password} = _req.body;
    
    if(!email || !password){
        return res.status(400).json({message: "All fields are required"});
    }
    
    const userExists = await User.findOne({email});
    if(!userExists){
       return res.status(400).json({message: "User not found,sign up!"});
    }
   
    //check if password matches
    const isMatch = await bcrypt.compare(password, userExists.password);
    if(!isMatch){
        return res.status(400).json({message: "Invalid credentials"});
    }
//generate token with user id
const token = generateToken(userExists._id);
if(userExists && isMatch){
    const {_id, name, email, role, photo, bio, isVerified} = userExists;
     res.cookie("token", token, {
        path: "/",
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000, //30 days 
        sameSite: true,
        secure: true,   
    });

    //send back user and token in the response to client
    return res.status(200).json({_id, name, email, role, photo, bio, isVerified, token});
}
else{
    return res.status(400).json({message: "Invalid emai or password"});
}
}); 
//logout user

export const logoutUser = asyncHandler(async (_req, res) => {
    res.clearCookie("token");
    res.status(200).json({message: "Logged out successfully"});
});