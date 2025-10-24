import { Request, Response } from "express";
import Architect from "../models/architect.model";
import Project from "../models/project.model";
import path from "path";
import fs from "fs";

export const createArchitect = async (req: any, res: Response) => {
  try {
    const { specialties, bio, portfolio } = req.body;
    const architect = await Architect.create({
      userId: req.user.id,
      specialties,
      bio,
      portfolio
    });
    res.status(201).json({ success: true, data: architect });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const updateArchitect = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const architect = await Architect.findByIdAndUpdate(id, updates, { new: true });
    if (!architect || architect.isDeleted) {
      return res.status(404).json({ success: false, error: { message: "Architect not found" } });
    }

    res.status(200).json({ success: true, data: architect });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const deleteArchitect = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const architect = await Architect.findByIdAndUpdate(id, { isDeleted: true }, { new: true });

    if (!architect) {
      return res.status(404).json({ success: false, error: { message: "Architect not found" } });
    }

    res.status(200).json({ success: true, data: { message: "Architect soft deleted" } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const listArchitects = async (req: Request, res: Response) => {
  try {
    const architects = await Architect.find({ isDeleted: false }).populate("userId", "fullName email");
    res.status(200).json({ success: true, data: architects });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getAllArchitects = async (req: any, res: Response) => {
  try {
    const architects = await Architect.find({ isDeleted: false })
      .populate("userId", "fullName email");
    res.status(200).json({ success: true, data: architects });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getArchitectById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const architect = await Architect.findById(id).populate("userId", "fullName email");

    if (!architect || architect.isDeleted) {
      return res.status(404).json({ success: false, error: { message: "Architect not found" } });
    }

    res.status(200).json({ success: true, data: architect });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const hardDeleteArchitect = async (req: any, res: Response) => {
  try {
    const { id } = req.params;

    const architect = await Architect.findByIdAndDelete(id);
    if (!architect) {
      return res.status(404).json({ success: false, error: { message: "Architect not found" } });
    }

    res.status(200).json({ success: true, data: { message: "Architect permanently deleted" } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const serveArchitectPhoto = async (req: Request, res: Response) => {
  const { uid, file } = req.params;
  const filePath = path.join(__dirname, `../../uploads/users/${uid}/${file}`);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ success: false, error: { message: "Photo not found" } });
  }

  res.sendFile(filePath);
};

export const getMyProfile = async (req: any, res: Response) => {
  try {
    const architect = await Architect.findOne({ userId: req.user.id }).populate("userId", "fullName email");
    if (!architect) return res.status(404).json({ success: false, error: { message: "Profile not found" } });

    res.status(200).json({ success: true, data: architect });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const updateMyProfile = async (req: any, res: Response) => {
  try {
    const { fullName, email, bio } = req.body;

    const architect = await Architect.findOneAndUpdate(
      { userId: req.user.id },
      { bio },
      { new: true }
    );

    if (!architect) {
      return res.status(404).json({ success: false, error: { message: "Profile not found" } });
    }

    res.status(200).json({ success: true, data: architect });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getArchitectProjects = async (req: any, res: Response) => {
  try {
    const projects = await Project.find({ architectId: req.user.id })
      .populate("clientId", "fullName email");
    res.status(200).json({ success: true, data: projects });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getArchitectEarnings = async (req: any, res: Response) => {
  try {
    const earnings = 25000; 
    const payouts = [
      { amount: 10000, date: "2025-09-10" },
      { amount: 15000, date: "2025-10-01" }
    ];

    res.status(200).json({
      success: true,
      data: { totalEarnings: earnings, payoutHistory: payouts }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
};