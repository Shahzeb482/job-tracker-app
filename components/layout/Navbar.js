import Link from "next/link";
import AuthNav from "@/components/layout/AuthNav";

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/jobs", label: "Jobs" },
  { href: "/jobs/new", label: "Add" },
];

export default async function Navbar() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-14 items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">Job Tracker</p>
          <p className="hidden text-xs text-slate-500 sm:block">Track your job search progress</p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <p className="text-xs text-slate-600 sm:text-sm">{today}</p>
          <div className="hidden md:flex md:items-center">
            <AuthNav />
          </div>
        </div>
      </div>

      <nav
        className="flex gap-1 overflow-x-auto border-t border-slate-100 px-2 py-2 sm:px-4 md:hidden"
        aria-label="Primary"
      >
        {mobileLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
          >
            {item.label}
          </Link>
        ))}
        <div className="ml-auto flex shrink-0 items-center gap-2 py-1">
          <AuthNav />
        </div>
      </nav>
    </header>
  );
}
