import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

/**
 * Authenticated app shell: sidebar + navbar + main.
 * URLs are unchanged; this group only affects layout composition.
 */
export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
