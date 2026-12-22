import type { RequestHandler } from "express";
import { z } from "zod";

import * as challengeService from "../services/challenge.service.js";
import * as challengeRealtimeService from "../services/challenge-realtime.service.js";
import { AppError } from "../utils/app-error.js";
import {
  createGroupRoomSchema,
  listRoomsQuerySchema,
  roomParamsSchema,
  soloMatchmakingSchema
} from "../validations/challenge.validation.js";

type SoloMatchmakingBody = z.infer<typeof soloMatchmakingSchema>;
type CreateGroupRoomBody = z.infer<typeof createGroupRoomSchema>;
type ListRoomsQuery = z.infer<typeof listRoomsQuerySchema>;
type RoomParams = z.infer<typeof roomParamsSchema>;

const getAuthUserId = (req: Parameters<RequestHandler>[0]): string => {
  if (!req.authUser?.userId) {
    throw new AppError(401, "Authentification requise.");
  }
  return req.authUser.userId;
};

export const findOrCreateSoloMatch: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const userId = getAuthUserId(req);
    const { subject, questionCount } = res.locals
      .validated as SoloMatchmakingBody;

    const result = await challengeRealtimeService.findOrCreateSoloMatchAndNotify(
      userId,
      {
        subject,
        questionCount
      }
    );

    const statusCode = result.action === "CREATED" ? 201 : 200;
    const message =
      result.action === "MATCHED"
        ? "Adversaire trouvé ! Le duel est complet."
        : "Recherche d'un adversaire en cours.";

    return res.status(statusCode).json({
      success: true,
      message,
      data: result
    });
  } catch (error) {
    return next(error);
  }
};

export const createGroupRoom: RequestHandler = async (req, res, next) => {
  try {
    const userId = getAuthUserId(req);
    const { subject, questionCount } = res.locals
      .validated as CreateGroupRoomBody;

    const room = await challengeRealtimeService.createGroupRoomAndNotify(
      userId,
      {
        subject,
        questionCount
      }
    );

    return res.status(201).json({
      success: true,
      message: "Salon de groupe créé avec succès.",
      data: { room }
    });
  } catch (error) {
    return next(error);
  }
};

export const listAvailableRooms: RequestHandler = async (req, res, next) => {
  try {
    const userId = getAuthUserId(req);
    const { mode, subject } = res.locals.validated as ListRoomsQuery;

    const rooms = await challengeService.listAvailableRooms(userId, {
      mode,
      subject
    });

    return res.status(200).json({
      success: true,
      data: { rooms }
    });
  } catch (error) {
    return next(error);
  }
};

export const getActiveRoom: RequestHandler = async (req, res, next) => {
  try {
    const userId = getAuthUserId(req);
    const room = await challengeService.getActiveRoomForUser(userId);

    return res.status(200).json({
      success: true,
      data: { room }
    });
  } catch (error) {
    return next(error);
  }
};

export const getRoomDetails: RequestHandler = async (req, res, next) => {
  try {
    const userId = getAuthUserId(req);
    const { roomId } = res.locals.validated as RoomParams;

    const room = await challengeService.getRoomDetails(userId, roomId);

    return res.status(200).json({
      success: true,
      data: { room }
    });
  } catch (error) {
    return next(error);
  }
};

export const joinRoom: RequestHandler = async (req, res, next) => {
  try {
    const userId = getAuthUserId(req);
    const { roomId } = res.locals.validated as RoomParams;

    const room = await challengeRealtimeService.joinRoomAndNotify(
      userId,
      roomId
    );

    return res.status(200).json({
      success: true,
      message:
        room.status === "FULL"
          ? room.mode === "SOLO"
            ? "Duel complet ! La partie peut commencer."
            : "Salon complet ! Les deux équipes sont prêtes."
          : "Vous avez rejoint le salon.",
      data: { room }
    });
  } catch (error) {
    return next(error);
  }
};

export const leaveRoom: RequestHandler = async (req, res, next) => {
  try {
    const userId = getAuthUserId(req);
    const { roomId } = res.locals.validated as RoomParams;

    const result = await challengeRealtimeService.leaveRoomAndNotify(
      userId,
      roomId
    );

    return res.status(200).json({
      success: true,
      message: "Vous avez quitté le salon.",
      data: { room: result.room }
    });
  } catch (error) {
    return next(error);
  }
};

export const startRoom: RequestHandler = async (req, res, next) => {
  try {
    const userId = getAuthUserId(req);
    const { roomId } = res.locals.validated as RoomParams;

    const room = await challengeRealtimeService.startRoomAndNotify(
      userId,
      roomId
    );

    return res.status(200).json({
      success: true,
      message: "La partie a commencé.",
      data: { room }
    });
  } catch (error) {
    return next(error);
  }
};
