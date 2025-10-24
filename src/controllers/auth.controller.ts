import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/user.model";
import { generateTokens } from "../utils/jwt.util";
import { sendEmail } from "../services/email.service";
import axios from "axios";
import { OAuth2Client, TokenPayload } from "google-auth-library";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password, profileType } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, error: { message: "User already exists" } });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "Client",
      profileType,
      otpCode: otp,
      otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000) 
    });

    await sendEmail(
      email,
      "Verify your email - B2C Platform",
      `Your OTP code is ${otp}. It expires in 10 minutes.`,
      `<h3>Email Verification</h3><p>Your OTP code is <b>${otp}</b>. It expires in 10 minutes.</p>`
    );

    return res.status(201).json({
      success: true,
      data: { message: "Registration successful. Please check your email for OTP." }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ success: false, error: { message: "Invalid credentials" } });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ success: false, error: { message: "Invalid credentials" } });

    const tokens = generateTokens({ id: user._id, role: user.role });

    return res.status(200).json({
      success: true,
      data: {
        ...tokens,
        user: {
          userId: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role
        }
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }

    if (user.isVerified) {
      return res.status(400).json({ success: false, error: { message: "User already verified" } });
    }

    if (user.otpCode !== otp || !user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      return res.status(400).json({ success: false, error: { message: "Invalid or expired OTP" } });
    }

    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    return res.status(200).json({ success: true, data: { message: "Email verified successfully" } });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const logout = async (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    data: { message: "Logged out successfully. Please clear tokens on client side." }
  });
};

export const changePassword = async (req: any, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: { message: "Current password is incorrect" } });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({ success: true, data: { message: "Password changed successfully" } });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otpCode = otp;
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendEmail(
      email,
      "Password Reset OTP - B2C Platform",
      `Your OTP code is ${otp}. It expires in 10 minutes.`,
      `<h3>Password Reset</h3><p>Your OTP code is <b>${otp}</b>. It expires in 10 minutes.</p>`
    );

    return res.status(200).json({
      success: true,
      data: { message: "OTP sent to your email for password reset." }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const resendOtp = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }

    if (user.isVerified) {
      return res.status(400).json({ success: false, error: { message: "User already verified" } });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otpCode = otp;
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendEmail(
      email,
      "Resend OTP - B2C Platform",
      `Your OTP code is ${otp}. It expires in 10 minutes.`,
      `<h3>Email Verification</h3><p>Your OTP code is <b>${otp}</b>. It expires in 10 minutes.</p>`
    );

    return res.status(200).json({ success: true, data: { message: "OTP resent successfully" } });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { email, otp, newPassword } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }

    if (user.otpCode !== otp || !user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      return res.status(400).json({ success: false, error: { message: "Invalid or expired OTP" } });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.otpCode = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    return res.status(200).json({ success: true, data: { message: "Password reset successfully" } });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res
        .status(400)
        .json({ success: false, error: { message: "Missing Google token" } });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: token as string,
      audience: process.env.GOOGLE_CLIENT_ID as string,
    });

    const payload: TokenPayload | undefined = ticket.getPayload();

    if (!payload?.email) {
      return res
        .status(400)
        .json({ success: false, error: { message: "Invalid Google token" } });
    }

    let user = await User.findOne({ email: payload.email });

    if (!user) {
      user = await User.create({
        fullName: payload.name || "Google User",
        email: payload.email,
        password: "GOOGLE_AUTH",
        isVerified: true,
        role: "Client",
      });
    }

    // ✅ Generate JWT tokens
    const tokens = generateTokens({ id: user._id, role: user.role });

    // --- THIS IS THE ADDED LINE ---
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    return res.status(200).json({
      success: true,
      data: {
        ...tokens,
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error: any) {
    console.error("[GOOGLE LOGIN ERROR]", error);
    return res
      .status(500)
      .json({ success: false, error: { message: error.message } });
  }
};

export const linkedinLogin = async (req: Request, res: Response) => {
  try {
    const { accessToken } = req.body;
    if (!accessToken) {
      return res.status(400).json({ success: false, error: { message: "Missing LinkedIn token" } });
    }

    const profileRes = await axios.get("https://api.linkedin.com/v2/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    const profile = profileRes.data;

    if (!profile.email || !profile.name) {
      return res.status(400).json({ success: false, error: { message: "Invalid LinkedIn token" } });
    }

    let user = await User.findOne({ email: profile.email });

    if (!user) {
      user = await User.create({
        fullName: profile.name,
        email: profile.email,
        password: "LINKEDIN_AUTH",
        isVerified: true,
        role: "Client"
      });
    }

    const tokens = generateTokens({ id: user._id, role: user.role });

    return res.status(200).json({
      success: true,
      data: {
        ...tokens,
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role
        }
      }
    });
  } catch (error: any) {
    console.error(error.response?.data || error.message);
    return res.status(500).json({ success: false, error: { message: "LinkedIn login failed" } });
  }
};