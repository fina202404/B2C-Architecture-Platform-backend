import { Router } from "express";
import { createArchitect, updateArchitect, deleteArchitect, listArchitects, getAllArchitects, getArchitectById, getArchitectEarnings, getArchitectProjects, getMyProfile, hardDeleteArchitect, serveArchitectPhoto, updateMyProfile } from "../controllers/architect.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.post("/", authenticateToken, createArchitect);
router.put("/:id", authenticateToken, updateArchitect);
router.delete("/:id", authenticateToken, deleteArchitect);
router.get("/", listArchitects);

router.get("/", authenticateToken, getAllArchitects);
router.get("/:id", authenticateToken, getArchitectById);
router.delete("/:id", authenticateToken, hardDeleteArchitect);

router.get("/user/me", authenticateToken, getMyProfile);
router.put("/user/update", authenticateToken, updateMyProfile);

router.get("/user/:uid/photos/:file", serveArchitectPhoto);

router.get("/projects", authenticateToken, getArchitectProjects);

router.get("/payment/earnings", authenticateToken, getArchitectEarnings);

export default router;