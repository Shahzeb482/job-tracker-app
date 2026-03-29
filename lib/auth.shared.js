/**
 * Session + callbacks only (no providers). Safe for Edge middleware import graph.
 */
export const authSession = {
  strategy: "jwt",
  maxAge: 30 * 24 * 60 * 60,
};

export const authPages = {
  signIn: "/login",
};

export const authCallbacks = {
  async jwt({ token, user }) {
    if (user?.id) {
      token.sub = user.id;
      token.id = user.id;
    }
    return token;
  },
  async session({ session, token }) {
    if (session.user) {
      session.user.id = token.sub ?? token.id;
    }
    return session;
  },
};
