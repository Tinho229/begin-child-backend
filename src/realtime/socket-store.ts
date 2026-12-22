import type { Server as SocketIOServer } from "socket.io";

let ioInstance: SocketIOServer | null = null;
const disconnectTimers = new Map<string, NodeJS.Timeout>();

export const classRoomName = (classLevel: string): string =>
  `class:${classLevel}`;

export const challengeRoomName = (roomId: string): string =>
  `room:${roomId}`;

export const userRoomName = (userId: string): string => `user:${userId}`;

export const setSocketServer = (io: SocketIOServer | null): void => {
  ioInstance = io;
};

export const getSocketServer = (): SocketIOServer | null => ioInstance;

export const cancelDisconnectTimer = (userId: string): void => {
  const existing = disconnectTimers.get(userId);
  if (existing) {
    clearTimeout(existing);
    disconnectTimers.delete(userId);
  }
};

export const scheduleDisconnectTimer = (
  userId: string,
  delayMs: number,
  onExpire: () => Promise<void>
): void => {
  cancelDisconnectTimer(userId);

  const timer = setTimeout(() => {
    disconnectTimers.delete(userId);
    void onExpire().catch((error) => {
      console.error(
        `Erreur lors du nettoyage après déconnexion (${userId}) :`,
        error
      );
    });
  }, delayMs);

  disconnectTimers.set(userId, timer);
};

export const clearAllDisconnectTimers = (): void => {
  for (const timer of disconnectTimers.values()) {
    clearTimeout(timer);
  }
  disconnectTimers.clear();
};
