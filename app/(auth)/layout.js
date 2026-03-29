/**
 * Auth routes (/login, /signup): no sidebar or dashboard shell.
 * SessionProvider lives in the root layout for next-auth/react.
 */
export default function AuthLayout({ children }) {
  return <div className="min-h-screen">{children}</div>;
}
