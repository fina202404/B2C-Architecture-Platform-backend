import { Request, Response } from "express";
import Message from "../models/message.model";
import Project from "../models/project.model";
import Notification from "../models/notification.model"; 

export const sendMessage = async (req: any, res: Response) => {
  try {
    const { projectId } = req.params;
    const { text } = req.body;

    const project = await Project.findById(projectId);
    if (!project)
      return res.status(404).json({ success: false, error: { message: "Project not found" } });

    if (
      project.clientId.toString() !== req.user.id &&
      project.architectId?.toString() !== req.user.id
    ) {
      return res
        .status(403)
        .json({ success: false, error: { message: "Not authorized" } });
    }

    const message = await Message.create({
      projectId,
      senderId: req.user.id,
      text,
      readBy: [req.user.id]
    });

    const recipientId =
      project.clientId.toString() === req.user.id ? project.architectId : project.clientId;

    if (recipientId) {
      await Notification.create({
        userId: recipientId,
        type: "NEW_MESSAGE",
        message: `New message in project "${project.title}"`,
        link: `/projects/${projectId}/chat`
      });
    }

    return res.status(201).json({ success: true, data: message });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};
export const getMessages = async (req: any, res: Response) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ success: false, error: { message: "Project not found" } });

    if (
      project.clientId.toString() !== req.user.id &&
      project.architectId?.toString() !== req.user.id
    ) {
      return res.status(403).json({ success: false, error: { message: "Not authorized" } });
    }

    const messages = await Message.find({ projectId })
      .populate("senderId", "fullName email role")
      .sort({ createdAt: 1 });

    return res.status(200).json({ success: true, data: messages });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};
