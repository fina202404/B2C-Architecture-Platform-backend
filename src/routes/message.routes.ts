import { Router } from "express";
import { getMessages, sendMessage } from "../controllers/message.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.post("/projects/:projectId/messages", authenticateToken, sendMessage);
router.get("/projects/:projectId/messages", authenticateToken, getMessages);

export default router;