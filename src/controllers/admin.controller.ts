import { Request, Response } from "express";
import Package from "../models/package.model";
import Project from "../models/project.model";
import User from "../models/user.model";

/* ===========================================================
   🔹 Get All Packages (Admin only)
   =========================================================== */
export const getAllPackages = async (req: any, res: Response) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    const packages = await Package.find();
    return res.status(200).json({ success: true, data: packages });
  } catch (error: any) {
    console.error("❌ Error fetching packages:", error);
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

/* ===========================================================
   🔹 Create Package (Admin only)
   =========================================================== */
export const createPackage = async (req: any, res: Response) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    const { name, description, price, duration, isActive } = req.body;

    const pkg = await Package.create({ name, description, price, duration, isActive });
    return res.status(201).json({ success: true, data: pkg });
  } catch (error: any) {
    console.error("❌ Error creating package:", error);
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

/* ===========================================================
   🔹 Get All Projects (Admin only)
   =========================================================== */
export const getAllProjects = async (req: any, res: Response) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    const projects = await Project.find()
      .populate("clientId", "fullName email")
      .populate("architectId", "fullName email");

    // Format for frontend table display
    const formatted = projects.map((p: any) => ({
    _id: p._id,
    name: p.title,
    architectName: p.architectId ? (p.architectId as any).fullName : "N/A",
    clientName: p.clientId ? (p.clientId as any).fullName : "N/A",
    status: p.status,
  }));

    return res.status(200).json(formatted);
  } catch (error: any) {
    console.error("❌ Error fetching projects:", error);
    return res.status(500).json({ message: error.message });
  }
};

/*Get All Transactions (Admin only)*/
export const getAllTransactions = async (req: any, res: Response) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    // Example mock transactions (replace with real payment DB later)
    const transactions = [
      {
        id: "txn_001",
        user: "John Doe",
        amount: 5000,
        status: "Success",
        createdAt: new Date(),
      },
      {
        id: "txn_002",
        user: "Jane Smith",
        amount: 10000,
        status: "Pending",
        createdAt: new Date(),
      },
    ];

    return res.status(200).json({ success: true, data: transactions });
  } catch (error: any) {
    console.error("❌ Error fetching transactions:", error);
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

/*Update User Active/Inactive Status (Admin only)*/
export const updateUserStatus = async (req: any, res: Response) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        error: { message: "isActive must be a boolean value" },
      });
    }

    const user = await User.findByIdAndUpdate(id, { isActive }, { new: true });

    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }

    return res.status(200).json({
      success: true,
      data: {
        message: `User ${isActive ? "activated" : "deactivated"} successfully`,
        user,
      },
    });
  } catch (error: any) {
    console.error("❌ Error updating user status:", error);
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

/*Update User Role (Admin only)*/
export const updateUserRole = async (req: any, res: Response) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }

    const { id } = req.params;
    const { role } = req.body;
    const validRoles = ["Client", "Architect", "Admin"];

    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        error: { message: `Invalid role. Allowed values: ${validRoles.join(", ")}` },
      });
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true });

    if (!user) {
      return res.status(404).json({ success: false, error: { message: "User not found" } });
    }

    return res.status(200).json({
      success: true,
      data: { message: "User role updated successfully", user },
    });
  } catch (error: any) {
    console.error("❌ Error updating user role:", error);
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};
