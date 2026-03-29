import { handlers } from "@/lib/auth";

/** Session/callbacks use Prisma + Node crypto; keep off Edge (middleware calls this route). */
export const runtime = "nodejs";

export const { GET, POST } = handlers;
