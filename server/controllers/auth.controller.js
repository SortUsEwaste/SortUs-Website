import { User } from '../models/user.model.js';
import FPEmailBody from '../resources/FPEmailBody.js';
import { AppError } from '../utils/AppError.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { sendEmail } from '../config/sendEmail.js';
import admin from '../config/firebase.js';

// --- All functions are present and exported below ---

export const checkAuthStatus = async (req, res) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "User is Not Authenticated",
      success: false,
    });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.email = payload?.email;
    req.role = payload?.role;

    return res.status(200).json({
      message: "User Info Fetched Successfully",
      payload,
    });
  } catch (error) {
    res.status(501).json({
      status: 'false',
      message: 'User Auth Status Checker Failed',
      error
    });
  }
}

export const register = async (req, res, next) => {
  const { firebaseUid, fullName, email, username, role, password, contactNo } = req.body;
  try {
    if (!firebaseUid || !fullName || !contactNo || !email || !username || !password) {
      return next(new AppError('All fields are required', 400));
    }

    const existingUserByEmail = await User.findOne({ email });
    if (existingUserByEmail) {
      return next(new AppError('Email already in use', 400));
    }

    const existingUserByUsername = await User.findOne({ username });
    if (existingUserByUsername) {
      return next(new AppError('Username already taken', 400));
    }

    const existingUserByFirebaseUid = await User.findOne({ firebaseUid });
    if (existingUserByFirebaseUid) {
      return next(new AppError('Firebase UID already registered', 400));
    }

    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await User.create({
      firebaseUid,
      email,
      fullName,
      username,
      contactNo,
      role: role || 'user',
      password: hashedPassword,
      profileComplete: true,
    });

    const userResponse = { ...newUser.toObject() };
    delete userResponse.password;

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: {
        user: userResponse,
      },
    });
  } catch (error) {
    res.status(501).json({
      status: 'error',
      message: 'User not registered',
      error: error.message || error,
    });
  }
};

export const login = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return next(new AppError('Email and password are required', 400));
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return next(new AppError('Invalid email or password', 401));
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return next(new AppError('Invalid email or password', 401));
    }

    const payload = {
      email: user?.email,
      role: user?.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '2d',
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 2 * 24 * 60 * 60 * 1000,
      partitioned: true,
    });

    const userResponse = { ...user.toObject() };
    delete userResponse.password;

    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: {
        user: userResponse,
      },
    });
  } catch (error) {
    res.status(501).json({
      status: 'false',
      message: 'User Login Failed',
      error
    });
  }
};

export const googleSignIn = async (req, res, next) => {
  try {
    const { token } = req.body;

    if (!token) {
      return next(new AppError('ID Token not provided.', 400));
    }

    const decodedToken = await admin.auth().verifyIdToken(token);
    const { name, email, uid } = decodedToken;

    let user = await User.findOne({ email });

    if (!user) {
      let baseUsername = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '');
      let randomSuffix = crypto.randomBytes(3).toString('hex');
      let finalUsername = `${baseUsername}${randomSuffix}`;
      
      while (await User.findOne({ username: finalUsername })) {
        randomSuffix = crypto.randomBytes(3).toString('hex');
        finalUsername = `${baseUsername}${randomSuffix}`;
      }
      
      const temporaryPassword = crypto.randomBytes(16).toString('hex');
      const hashedPassword = await bcrypt.hash(temporaryPassword, 12);

      user = new User({
        firebaseUid: uid,
        fullName: name,
        email: email,
        username: finalUsername,
        password: hashedPassword,
        contactNo: 0,
        isVerified: true,
      });

      await user.save();
    } else {
      if (!user.firebaseUid) {
        user.firebaseUid = uid;
      }
      user.isVerified = true; 
      await user.save();
    }

    const payload = {
      email: user.email,
      role: user.role,
    };
    const sessionToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '2d',
    });

    res.cookie("token", sessionToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 2 * 24 * 60 * 60 * 1000,
      partitioned: true,
    });
    
    const userResponse = { ...user.toObject() };
    delete userResponse.password;

    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: {
        user: userResponse,
      },
    });

  } catch (error) {
    console.error('Error in Google Sign-In controller:', error);
    next(error);
  }
};

export const logout = async (req, res) => {
  await res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    partitioned: true,
  });
  res.status(200).json({ message: "Logged out successfully" });
};

export const forgotPaswordEmail = async (req, res, next) => {
  const { email } = req.body;
  if (!email) return next(new AppError('Email is required', 400));

  try {
    const user = await User.findOne({ email });
    if (!user) return next(new AppError('Email not registered', 401));

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = Date.now() + 10 * 60 * 1000;

    user.otp = await bcrypt.hash(otp, 10);
    user.otpExpiry = otpExpiry;
    await user.save({ validateBeforeSave: false });

    await sendEmail({
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP is ${otp}`,
      html: FPEmailBody({ otp, email, CLIENT_ORIGIN: process.env.CLIENT_ORIGIN })
    });

    res.status(200).json({
      status: true,
      message: 'OTP sent to email',
    });

  } catch (error) {
    console.log(error);
    res.status(501).json({
      status: false,
      message: 'forgotPaswordEmail Controller Failed',
    });
  }
};

export const forgotPasswordOtpSubmission = async (req, res, next) => {
  const { otp } = req.body;
  const { email } = req.params;
  if (!email || !otp) return next(new AppError('Email and OTP are required', 400));

  try {
    const user = await User.findOne({ email }).select('+otp +otpExpiry +resetPasswordToken');
    if (!user || !user.otp || !user.otpExpiry) return next(new AppError('OTP expired or invalid', 400));

    const hashedOtp = await bcrypt.compare(otp, user?.otp);
    if (!hashedOtp || user.otpExpiry < Date.now()) {
      return next(new AppError('Invalid or expired OTP', 400));
    }

    user.otp = undefined;
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      status: true,
      message: 'OTP verified successfully',
    });

  } catch (error) {
    res.status(501).json({
      status: false,
      message: 'forgotPasswordOtpSubmission Controller Failed',
    });
  }
};

export const forgotPasswordResetPassword = async (req, res, next) => {
  const { email } = req.params;
  const { newPassword } = req.body;

  if (!email || !newPassword) {
    return next(new AppError('Email, OTP, and new password are required', 400));
  }

  try {
    const user = await User.findOne({ email }).select('+otp +otpExpiry +password');

    if (!user) {
      return next(new AppError('Invalid email or user not found', 404));
    }

    if (!user.otpExpiry || user.otpExpiry < Date.now()) {
      return next(new AppError('OTP is invalid or has expired', 400));
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.otp = undefined;
    user.otpExpiry = undefined;

    await user.save();
    res.status(200).json({
      status: true,
      message: 'Password reset successful. Please log in with your new password.'
    });
  } catch (error) {
    console.error("Password reset failed:", error);
    next(new AppError('Password reset failed', 500));
  }
};