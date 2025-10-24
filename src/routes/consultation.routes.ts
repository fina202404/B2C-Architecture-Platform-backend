import { Router } from "express";
import { bookConsultation, getArchitectAvailability, getMyConsultations, updateConsultationStatus } from "../controllers/consultation.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.post("/book", authenticateToken, bookConsultation);
router.get("/my", authenticateToken, getMyConsultations);
router.put("/:id/status", authenticateToken, updateConsultationStatus);
router.get("/architects/:architectId/availability", getArchitectAvailability);

export default router;