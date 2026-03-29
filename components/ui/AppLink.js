import Link from "next/link";

const base =
  "inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2";

const styles = {
  primary: `${base} bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500`,
  secondary: `${base} border border-slate-300 bg-white text-slate-800 shadow-sm hover:bg-slate-50 focus:ring-blue-500`,
};

export default function AppLink({ href, children, variant = "primary", className = "" }) {
  const s = styles[variant] || styles.primary;
  return (
    <Link href={href} className={`${s} ${className}`.trim()}>
      {children}
    </Link>
  );
}
