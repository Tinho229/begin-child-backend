import { Router } from "express";
import * as learningController from "../controllers/learning.controller.js";
import {
  authenticate,
  optionalAuthenticate,
} from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/subjects", learningController.listSubjects);
router.get(
  "/subjects/:slug/path",
  optionalAuthenticate,
  learningController.getSubjectPath,
);
router.get("/lessons/:id", learningController.getLesson);
router.post(
  "/lessons/:id/complete",
  authenticate,
  learningController.completeLesson,
);

export default router;
