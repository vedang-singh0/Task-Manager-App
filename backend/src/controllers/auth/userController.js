import asyncHandler from 'express-async-handler';
import User from '../../models/auth/userModel.js';
import generateToken from '../../helpers/generateToken.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Token from '../../models/auth/Token.js';
import crypto from 'node:crypto';
import hashToken from '../../helpers/hashToken.js';
import sendEmail from '../../helpers/sendEmails.js';

export const registerUser = asyncHandler(async (_req, res) => {
    const { name, email, password } = _req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
        name,
        email,
        password,
    });

    // Generate token with user id
    const token = generateToken(user._id);

    // Send back user and token in the response to client
    res.cookie("token", token, {
        path: "/",
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        sameSite: true,
        secure: process.env.NODE_ENV === "production",
    });

    if (user) {
        const { _id, name, email, role, photo, bio, isVerified } = user;
        return res.status(201).json({ _id, name, email, role, photo, bio, isVerified, token });
    } else {
        return res.status(400).json({ message: "Invalid user data" });
    }
});

// User login
export const loginUser = asyncHandler(async (_req, res) => {
    const { email, password } = _req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const userExists = await User.findOne({ email });
    if (!userExists) {
        return res.status(400).json({ message: "User not found, sign up!" });
    }

    // Check if password matches
    const isMatch = await bcrypt.compare(password, userExists.password);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate token with user id
    const token = generateToken(userExists._id);
    if (userExists && isMatch) {
        const { _id, name, email, role, photo, bio, isVerified } = userExists;
        res.cookie("token", token, {
            path: "/",
            httpOnly: true,
            maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
            sameSite: true,
            secure: process.env.NODE_ENV === "production",
        });

        // Send back user and token in the response to client
        return res.status(200).json({ _id, name, email, role, photo, bio, isVerified, token });
    } else {
        return res.status(400).json({ message: "Invalid email or password" });
    }
});

// User logout
export const logoutUser = asyncHandler(async (_req, res) => {
    res.clearCookie("token");
    res.status(200).json({ message: "Logged out successfully" });
});

// Get user details
export const getUser = asyncHandler(async (_req, _res) => {
    const user = await User.findById(_req.user._id).select("-password");

    if (user) {
        return _res.status(200).json(user);
    } else {
        return _res.status(404).json({ message: "User not found!" });
    }
});

// Update user details
export const updateUser = asyncHandler(async (_req, res) => {
    const user = await User.findById(_req.user._id);

    if (user) {
        user.name = _req.body.name || user.name;
        user.photo = _req.body.photo || user.photo;
        user.bio = _req.body.bio || user.bio;

        if (_req.body.password) {
            user.password = _req.body.password;
        }

        const updated = await user.save();

        res.status(200).json({
            _id: updated._id,
            name: updated.name,
            email: updated.email,
            role: updated.role,
            photo: updated.photo,
            bio: updated.bio,
            isVerified: updated.isVerified,
        });
    } else {
        res.status(404).json({ message: "User not found!" });
    }
});

// Check user login status
export const userLoginStatus = asyncHandler(async (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Not authorized, please login!" });
    }
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded) {
        return res.status(200).json(true);
    } else {
        return res.status(401).json(false);
    }
});

// Verify email
export const verifyEmail = asyncHandler(async (_req, res) => {
    const user = await User.findById(_req.user._id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    if (user.isVerified) {
        return res.status(400).json({ message: "User already verified" });
    }

    let token = await Token.findOne({ userId: user._id });
    // If token exists, delete the existing one
    if (token) {
        await token.deleteOne();
    }

    // Create a verification token using the user id -> crypto
    const verificationToken = crypto.randomBytes(64).toString("hex") + user._id;
    // Hash the verification token
    const hashedToken = await hashToken(verificationToken);

    await new Token({
        userId: user._id,
        verificationToken: hashedToken,
        createdAt: Date.now(),
        expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    }).save();

    // Verification link
    const verificationLink = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;

    // Send email
    const subject = "Email verification - PlanIT";
    const send_to = user.email;
    const reply_to = "noreply@gmail.com";
    const template = "emailVerification"; // Ensure this matches the template name
    const send_from = process.env.USER_EMAIL;
    const name = user.name;
    const link = verificationLink;

    try {
        // Pass each argument separately to sendEmail
        await sendEmail(subject, send_to, reply_to, template, send_from, name, link);
        return res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
        console.log("Error sending email", error);
        return res.status(500).json({ message: "Email could not be sent" });
    }
});

//verify user -->email verification
export const verifyUser = asyncHandler(async (req, res) => {
    const{verificationToken}=req.params;
    if(!verificationToken){
        return res.status(400).json({message: "Invalid verification Token"});
    }
    //hash the verification token
    const hashedToken= hashToken(verificationToken);

    //find the token
    const userToken = await Token.findOne({verificationToken: hashedToken,
         //check if token exists
        expiresAt:{$gt:Date.now()},
    });
   
    if(!userToken){
        return res.status(400).json({message: "Invalid or expired verification token"});
    }

    //find the user
    const user = await User.findById(userToken.userId);
    if(user.isVerified){
        return res.status(400).json({message: "User already verified"});
    }
    //update user
    user.isVerified=true;
    await user.save();
    res.status(200).json({message: "User verified successfully"});
});

    export const forgotPassword = asyncHandler(async (req, res) => {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        //see if token exists
        let token = await Token.findOne({ userId: user._id });
        //if token exists, delete the existing one
        if (token) {
            await token.deleteOne();
        }
        //create a reset token usuing the user id -> crypto
        const passwordResetToken = crypto.randomBytes(64).toString("hex") + user._id;   
        //hash the reset token
        const hashedToken =  hashToken(passwordResetToken);
        await new Token({
            userId: user._id,
            passwordResetToken: hashedToken,
            createdAt: Date.now(),
            expiresAt: Date.now() + 60 * 60 * 1000, //1 hour
        }).save();

        //reset link
        const resetLink = `${process.env.CLIENT_URL}/reset-password/${passwordResetToken}`;
        //send email
        const subject = "Password reset - PlanIT";
        const send_to = user.email;
        const send_from= process.env.USER_EMAIL;
        const template = "forgotPassword";
        const reply_to = "noreply@noreply.com";
         //ensure this matches the template name
        const name = user.name;
        const link = resetLink;

        try {
            await sendEmail(subject, send_to,send_from,template, reply_to,   name, link);
            res.status(200).json({ message: "Email sent successfully" });
        } catch (error) {
            console.log("Error sending email", error);
            return res.status(500).json({ message: "Email could not be sent" });
            
        }

    });


export const resetPassword = asyncHandler(async (req, res) => {
    const {resetPasswordToken}= req.params;
    const {password}= req.body;

    if(!password){
        return res.status(400).json({message: "password is required"});
     }

    //hash the reset token
    const hashedToken= hashToken(resetPasswordToken);

    //check if token exists and still valid
    const userToken = await Token.findOne({
        passwordResetToken: hashedToken,

        expiresAt:{$gt:Date.now()},
    });
    if(!userToken){
        return res.status(400).json({message:"Invalid or expired reset token"})
    }
    const user = await User.findById(userToken.userId);

    user.password = password;
    await user.save();

    res.status(200).json({message:"Password reset successfully"});

});
export const changePassword = asyncHandler(async(req,res) => {
    const{currentPassword, newPassword} = req.body;
 
    if(!currentPassword||!newPassword) {
        return res.status(400).json({message:"All fields are required"});
    }  
const user = await User.findById(req.user._id);
const isMatch = await bcrypt.compare(currentPassword,user.password);

if(!isMatch){
    return res.status(400).json({message:"Invalid Password"});
}
if(isMatch){
    user.password = newPassword;
    await user.save();
    return res.status(200).json({message:"Password changed Successfully"});
}
else{
    return res.status(400).json({message:" Pssword could not change"});

}

});

