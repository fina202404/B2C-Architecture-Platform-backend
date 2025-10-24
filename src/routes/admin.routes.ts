import { Router } from "express";
import User from "../models/user.model";
import { authenticateToken } from "../middleware/auth.middleware";
import {
  getAllPackages,
  createPackage,
  getAllProjects,
  getAllTransactions,
  updateUserRole,
  updateUserStatus,
} from "../controllers/admin.controller";

const router = Router();
console.log("✅ Admin router file loaded");


// Public Test Route (for verifying backend connection)

router.get("/test", (req, res) => {
  res.status(200).send("✅ Admin router is active and working!");
});


// Protected Route: Get all users (Admin only)

router.get("/users", authenticateToken, async (req: any, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res
        .status(403)
        .json({ success: false, error: { message: "Forbidden" } });
    }

    const users = await User.find();
    res.json({ success: true, data: users });
  } catch (err) {
    console.error("❌ Error fetching users:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


//  Protected Analytics Summary

router.get("/analytics/summary", authenticateToken, async (req: any, res) => {
  if (req.user.role !== "Admin") {
    return res
      .status(403)
      .json({ success: false, error: { message: "Forbidden" } });
  }

  res.json({
    success: true,
    data: {
      totalRevenue: 150000,
      activeProjects: 45,
      newUsersThisMonth: 120,
    },
  });
});


//  Package Management

router.get("/packages", authenticateToken, getAllPackages);
router.post("/packages", authenticateToken, createPackage);


// Project & Transaction Management

router.get("/projects", authenticateToken, getAllProjects);
router.get("/payment/transactions", authenticateToken, getAllTransactions);


//  User Role & Status Updates

router.put("/users/:id/status", authenticateToken, updateUserStatus);
router.put("/users/:id/role", authenticateToken, updateUserRole);

export default router;
