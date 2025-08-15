import express from 'express';
import { register, login, googleSignIn, checkAuthStatus, logout, forgotPaswordEmail, forgotPasswordOtpSubmission, forgotPasswordResetPassword } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post("/logout", logout)
router.post('/google-signin', googleSignIn);
router.get("/checkAuth", checkAuthStatus)
router.post("/fp/email_submit", forgotPaswordEmail);
router.post("/fp/otp_submit/:email", forgotPasswordOtpSubmission);
router.put("/fp/new_password/:email", forgotPasswordResetPassword);

export default router;