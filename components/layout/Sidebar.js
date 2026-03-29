import SidebarLink from "./SidebarLink";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/jobs/new", label: "Add Job" },
  { href: "/jobs", label: "All Jobs" },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:block">
      <div className="sticky top-0 flex h-screen flex-col p-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Job Tracker
          </p>
          <p className="mt-2 text-xl font-bold tracking-tight text-slate-900">Workspace</p>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <SidebarLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>
      </div>
    </aside>
  );
}
