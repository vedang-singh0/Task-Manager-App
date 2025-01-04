import express from "express"; 
import { registerUser,
         loginUser, 
         logoutUser,
         getUser, 
         updateUser} from "../controllers/auth/userController.js";
import { adminMiddleware,protect } from "../middleware/authMiddleware.js";
import { deleteUser } from "../controllers/auth/adminController.js";

const router = express.Router();


router.post("/register", registerUser); 
router.post("/login", loginUser);   
router.get("/profile", logoutUser);
router.get("/user",protect, getUser);    
router.patch("/user",protect, updateUser);
router.delete("/admin/users/:id",protect, adminMiddleware,deleteUser);

export default router; 