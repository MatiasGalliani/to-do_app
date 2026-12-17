import { type NextFunction, type Request, type Response } from "express"
import jwt from "jsonwebtoken"

process.loadEnvFile();

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Unauthorized"
    })
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "There was an error with the token"
    })
  }

  const jwtSecret = process.env.JWT_SECRET

  if (!jwtSecret) {
    return res.status(500).json({
      error: "The jwtSecret was not found"
    })
  }

  try {
    const payload = jwt.verify(token, jwtSecret)
    res.locals.user = payload;
    return next();
  } catch {
    return res.status(401).json({
      error: "Invalid or expired token"
    })
  }
}
