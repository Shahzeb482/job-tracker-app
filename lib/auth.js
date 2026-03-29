import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { authConfig } from "@/lib/auth.config";

if (process.env.NODE_ENV === "production" && !process.env.AUTH_SECRET?.trim()) {
  throw new Error(
    "AUTH_SECRET is required in production. Set it in the environment (e.g. Vercel → Settings → Environment Variables)."
  );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
});

/**
 * Use in Server Components and Server Actions. Redirects to /login when unauthenticated.
 * @returns {Promise<{ id: string, email: string | null | undefined, name: string | null | undefined }>}
 */
export async function requireUser() {
  const session = await auth();
  const id = session?.user?.id;
  if (!id || typeof id !== "string") {
    redirect("/login");
  }
  return {
    id,
    email: session.user.email,
    name: session.user.name,
  };
}
