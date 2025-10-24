import { Request, Response } from "express";
import Project from "../models/project.model";

export const createProject = async (req: any, res: Response) => {
  try {
    const { title, description, serviceId, architectId } = req.body;

    const clientId = req.user.id;

    const project = await Project.create({
      title,
      description,
      serviceId,
      clientId,
      architectId: architectId && architectId.length === 24 ? architectId : undefined
    });

    return res.status(201).json({ success: true, data: project });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getMyProjects = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    let projects;

    if (user.role === "Client") {
      projects = await Project.find({ clientId: user.id });
    } else if (user.role === "Architect") {
      projects = await Project.find({ architectId: user.id });
    } else {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    return res.status(200).json({ success: true, data: projects });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export const getProjectById = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const user = (req as any).user;

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ success: false, error: { message: "Project not found" } });

    if (
      user.role === "Admin" ||
      project.clientId.toString() === user.id ||
      project.architectId?.toString() === user.id
    ) {
      return res.status(200).json({ success: true, data: project });
    }

    return res.status(403).json({ success: false, error: { message: "Forbidden" } });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};
