import { Router } from "express";

import * as challengeController from "../controllers/challenge.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createGroupRoomSchema,
  listRoomsQuerySchema,
  roomParamsSchema,
  soloMatchmakingSchema
} from "../validations/challenge.validation.js";

const router = Router();

router.use(authenticate);

// Salons ouverts pour la classe de l'élève
router.get(
  "/rooms",
  validate(listRoomsQuerySchema, "query"),
  challengeController.listAvailableRooms
);

// Salon actif de l'élève connecté (s'il existe)
router.get("/rooms/active", challengeController.getActiveRoom);

// Détail d'un salon
router.get(
  "/rooms/:roomId",
  validate(roomParamsSchema, "params"),
  challengeController.getRoomDetails
);

// Matchmaking solo (rejoindre un duel en attente ou en créer un)
router.post(
  "/solo/matchmaking",
  validate(soloMatchmakingSchema, "body"),
  challengeController.findOrCreateSoloMatch
);

// Créer un salon de défi groupe (3 vs 3)
router.post(
  "/group/rooms",
  validate(createGroupRoomSchema, "body"),
  challengeController.createGroupRoom
);

// Rejoindre un salon (solo ou groupe)
router.post(
  "/rooms/:roomId/join",
  validate(roomParamsSchema, "params"),
  challengeController.joinRoom
);

// Quitter un salon
router.post(
  "/rooms/:roomId/leave",
  validate(roomParamsSchema, "params"),
  challengeController.leaveRoom
);

// Démarrer la partie lorsque le salon est complet (hôte uniquement)
router.post(
  "/rooms/:roomId/start",
  validate(roomParamsSchema, "params"),
  challengeController.startRoom
);

export default router;
