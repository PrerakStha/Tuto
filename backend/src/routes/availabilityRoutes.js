import express from "express";
import {
  createSlot,
  getSlots,
  getSlotById,
  updateSlot,
  deleteSlot,
} from "../controllers/availabilityController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getSlots) 
  .post(authorize("tutor"), createSlot); 

router
  .route("/:id")
  .get(getSlotById) 
  .put(authorize("tutor"), updateSlot) 
  .delete(authorize("tutor", "admin"), deleteSlot); 

export default router;