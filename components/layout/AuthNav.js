import Link from "next/link";
import { auth } from "@/lib/auth";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function AuthNav() {
  const session = await auth();

  if (session?.user) {
    const label = session.user.email || session.user.name || "Account";
    return (
      <div className="flex min-w-0 max-w-[14rem] flex-col items-end gap-2 sm:max-w-none sm:flex-row sm:items-center sm:gap-3">
        <span className="hidden truncate text-xs text-slate-600 sm:inline sm:max-w-[12rem] sm:text-sm">
          {label}
        </span>
        <LogoutButton />
      </div>
    );
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      <Link
        href="/login"
        className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
      >
        Log in
      </Link>
      <Link
        href="/signup"
        className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
      >
        Sign up
      </Link>
    </div>
  );
}
