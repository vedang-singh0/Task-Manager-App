import express from "express"; 
import { registerUser,
         loginUser, 
         logoutUser,
         getUser,
         updateUser,
         userLoginStatus,
            verifyEmail,
         verifyUser,
         forgotPassword,
         resetPassword,
         changePassword} from "../controllers/auth/userController.js";
import { adminMiddleware,protect,creatorMiddleware } from "../middleware/authMiddleware.js";
import { deleteUser, getAllUsers } from "../controllers/auth/adminController.js";

const router = express.Router();


router.post("/register", registerUser); 
router.post("/login", loginUser);   
router.get("/profile", logoutUser);
router.get("/user",protect, getUser);    
router.patch("/user",protect, updateUser);
router.delete("/admin/users/:id",protect, adminMiddleware,deleteUser);

router.get("/admin/users",protect, creatorMiddleware  , getAllUsers);


router.get("/login-status", userLoginStatus);   

//verify user -->email verification
router.post("/verify-email/",protect,verifyEmail);

router.post("/verify-user/:verificationToken",verifyUser);

router.post("/reset-password/:resetPasswordToken",resetPassword);
 


router.post("/forgot-password",forgotPassword);
router.patch("/change-password",protect,changePassword);




                                                 
//reset password


export default router; 

