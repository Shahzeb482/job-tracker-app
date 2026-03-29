import Credentials from "@auth/core/providers/credentials";
import { authSession, authPages, authCallbacks } from "@/lib/auth.shared";

/**
 * Full Auth.js options for Node (API route + server). Credentials use dynamic imports.
 */
export const authConfig = {
  session: authSession,
  pages: authPages,
  trustHost: true,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { prisma } = await import("@/lib/prisma");
        const bcrypt = (await import("bcrypt")).default;

        const emailRaw = credentials?.email;
        const passwordRaw = credentials?.password;
        const email =
          typeof emailRaw === "string" ? emailRaw.trim().toLowerCase() : "";
        const password = typeof passwordRaw === "string" ? passwordRaw : "";

        if (!email || !password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user?.passwordHash) {
          return null;
        }

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email ?? email,
          name: user.name,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: authCallbacks,
};
