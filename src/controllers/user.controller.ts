import { Request, Response } from "express";
import User from "../models/user.model";

export const getMe = async (req: any, res: Response) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const updateMe = async (req: any, res: Response) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select("-password");

    if (!user) return res.status(404).json({ success: false, error: { message: "User not found" } });

    res.status(200).json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const softDeleteUser = async (req: any, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.user.id, { isDeleted: true }, { new: true });

    if (!user) return res.status(404).json({ success: false, error: { message: "User not found" } });

    res.status(200).json({ success: true, data: { message: "User soft deleted" } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};