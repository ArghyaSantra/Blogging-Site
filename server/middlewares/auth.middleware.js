// middleware/auth.middleware.js
import { db } from "../db/client.js";
import { sessions, users } from "../db/schema/index.js";
import { eq } from "drizzle-orm";

export async function requireAuth(req, res, next) {
  const token = req.cookies.session;

  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  const session = await db.query.sessions.findFirst({
    where: eq(sessions.token, token),
  });

  if (!session || session.expiresAt < new Date()) {
    return res.status(401).json({ message: "Session expired" });
  }

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.userId),
  });

  req.user = user;
  next();
}
