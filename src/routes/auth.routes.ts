import { Router } from "express";
import { register, login, verifyOtp, changePassword, forgotPassword, logout, resendOtp, resetPassword, googleLogin, linkedinLogin } from "../controllers/auth.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/logout", authenticateToken, logout);
router.post("/change-password", authenticateToken, changePassword);
router.post("/social-login/google", googleLogin);
router.post("/social-login/linkedin", linkedinLogin);

export default router;
