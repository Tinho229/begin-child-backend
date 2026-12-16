
import { RequestHandler } from "express";
import { ZodType } from "zod";

type ValidationSource = "body" | "query" | "params";

export const validate = (
  schema: ZodType,
  source: ValidationSource = "body"
): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Paramètres invalides.",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    const validatedData = result.data as Record<string, unknown>;

    res.locals.validated = {
      ...(res.locals.validated ?? {}),
      ...validatedData,
    };



    next();
  };
};
