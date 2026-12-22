
import { Router } from "express";

import {
  register,
  login,
  me,
  updateFcmToken,
  deleteFcmToken
} from "../controllers/auth.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authenticate, me);
router.post("/fcm-token", authenticate, updateFcmToken);
router.delete("/fcm-token", authenticate, deleteFcmToken);

export default router;
