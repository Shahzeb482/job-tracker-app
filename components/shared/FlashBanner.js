export default function FlashBanner(props) {
  const children = props.children;
  const variant = props.variant ?? "success";
  const styles =
    variant === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : "border-red-200 bg-red-50 text-red-900";

  return (
    <div role="status" className={"rounded-xl border px-4 py-3 text-sm leading-relaxed " + styles}>
      {children}
    </div>
  );
}
