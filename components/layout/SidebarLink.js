"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function isNavActive(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }
  if (href === "/jobs/new") {
    return pathname === "/jobs/new";
  }
  if (href === "/jobs") {
    if (pathname === "/jobs") {
      return true;
    }
    if (pathname.startsWith("/jobs/") && !pathname.startsWith("/jobs/new")) {
      return true;
    }
    return false;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SidebarLink({ href, label }) {
  const pathname = usePathname();
  const isActive = isNavActive(pathname, href);

  return (
    <Link
      href={href}
      className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      {label}
    </Link>
  );
}
