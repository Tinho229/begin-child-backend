import fs from "node:fs";
import path from "node:path";
import {
  cert,
  getApps,
  initializeApp,
  type App,
  type ServiceAccount
} from "firebase-admin/app";
import { getMessaging, type Messaging } from "firebase-admin/messaging";

let initialized = false;
let firebaseApp: App | null = null;
let warnedMissingCredentials = false;

const isValidServiceAccount = (
  value: unknown
): value is ServiceAccount => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;

  if ("project_info" in record && !("project_id" in record)) {
    console.warn(
      "Le fichier Firebase fourni est un fichier client Android (google-services.json), pas une clé privée de compte de service Firebase Admin. Téléchargez la clé depuis la console Firebase : Paramètres du projet > Comptes de service > Générer une nouvelle clé privée."
    );
    return false;
  }

  const hasProjectId =
    typeof record.project_id === "string" ||
    typeof record.projectId === "string";
  const hasClientEmail =
    typeof record.client_email === "string" ||
    typeof record.clientEmail === "string";
  const hasPrivateKey =
    typeof record.private_key === "string" ||
    typeof record.privateKey === "string";

  if (!hasProjectId || !hasClientEmail || !hasPrivateKey) {
    console.warn(
      "Le fichier de compte de service Firebase est incomplet (champs requis : project_id, client_email, private_key). Notifications push FCM désactivées."
    );
    return false;
  }

  return true;
};

const loadServiceAccount = (): ServiceAccount | null => {
  const inlineJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (inlineJson) {
    try {
      const decoded = inlineJson.startsWith("{")
        ? inlineJson
        : Buffer.from(inlineJson, "base64").toString("utf8");
      const parsed: unknown = JSON.parse(decoded);
      return isValidServiceAccount(parsed) ? parsed : null;
    } catch (error) {
      console.error("FIREBASE_SERVICE_ACCOUNT_JSON invalide :", error);
      return null;
    }
  }

  const configuredPath =
    process.env.FIREBASE_SERVICE_ACCOUNT_PATH?.trim() ||
    process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();

  const candidatePaths = [
    ...(configuredPath ? [configuredPath] : []),
    path.resolve(process.cwd(), "firebase-service-account.json")
  ];

  for (const filePath of candidatePaths) {
    if (fs.existsSync(filePath)) {
      try {
        const content = fs.readFileSync(filePath, "utf8");
        const parsed: unknown = JSON.parse(content);
        return isValidServiceAccount(parsed) ? parsed : null;
      } catch (error) {
        console.error(
          `Impossible de lire le fichier Firebase (${filePath}) :`,
          error
        );
        return null;
      }
    }
  }

  return null;
};

export const getFirebaseMessaging = (): Messaging | null => {
  if (initialized) {
    return firebaseApp ? getMessaging(firebaseApp) : null;
  }

  initialized = true;

  const existingApps = getApps();
  if (existingApps.length > 0) {
    firebaseApp = existingApps[0];
    return getMessaging(firebaseApp);
  }

  const serviceAccount = loadServiceAccount();
  if (!serviceAccount) {
    if (!warnedMissingCredentials) {
      warnedMissingCredentials = true;
      console.warn(
        "Firebase Admin non configuré (FIREBASE_SERVICE_ACCOUNT_PATH / FIREBASE_SERVICE_ACCOUNT_JSON absent) : notifications push FCM désactivées."
      );
    }
    return null;
  }

  try {
    firebaseApp = initializeApp({
      credential: cert(serviceAccount)
    });
    return getMessaging(firebaseApp);
  } catch (error) {
    console.error("Échec d'initialisation de Firebase Admin :", error);
    return null;
  }
};
