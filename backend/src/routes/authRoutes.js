import express from "express";
import {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
  deleteAccount,
  removeAvatar,
} from "../controllers/authController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/register", uploadAvatar, registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.put("/profile", protect, uploadAvatar, updateProfile);
router.delete("/avatar", protect, authorize("admin"), removeAvatar);
router.delete("/account", protect, deleteAccount);

export default router;