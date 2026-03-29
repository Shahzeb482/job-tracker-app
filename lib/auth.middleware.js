import NextAuth from "next-auth";
import { authSession, authPages, authCallbacks } from "@/lib/auth.shared";

/**
 * Edge middleware: JWT session checks only. No Prisma, bcrypt, adapter, or Credentials.
 */
export const { auth } = NextAuth({
  session: authSession,
  pages: authPages,
  trustHost: true,
  providers: [],
  callbacks: authCallbacks,
});
