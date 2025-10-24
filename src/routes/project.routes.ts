import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware";
import { createProject, getMyProjects, getProjectById } from "../controllers/project.controller";

const router = Router();

router.post("/", authenticateToken, createProject);
router.get("/", authenticateToken, getMyProjects);
router.get("/:projectId", authenticateToken, getProjectById);

export default router;
