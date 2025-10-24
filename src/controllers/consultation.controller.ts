import { Request, Response } from "express";
import Consultation from "../models/consultation.model";

export const bookConsultation = async (req: any, res: Response) => {
  try {
    const { architectId, startTime, paymentIntentId } = req.body;

    const consultation = await Consultation.create({
      clientId: req.user.id, 
      architectId,
      startTime,
      paymentIntentId
    });

    return res.status(201).json({ success: true, data: consultation });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getMyConsultations = async (req: any, res: Response) => {
  try {
    const consultations = await Consultation.find({ clientId: req.user.id })
      .populate("architectId", "fullName email");

    return res.status(200).json({ success: true, data: consultations });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const updateConsultationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const consultation = await Consultation.findByIdAndUpdate(id, { status }, { new: true });
    if (!consultation) {
      return res.status(404).json({ success: false, error: { message: "Consultation not found" } });
    }

    return res.status(200).json({ success: true, data: consultation });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getArchitectAvailability = async (req: Request, res: Response) => {
  try {
    const { architectId } = req.params;
    const slots = [
      { startTime: "2025-10-20T09:00:00Z", endTime: "2025-10-20T09:30:00Z" },
      { startTime: "2025-10-20T10:00:00Z", endTime: "2025-10-20T10:30:00Z" }
    ];

    return res.status(200).json({ success: true, data: { slots } });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};