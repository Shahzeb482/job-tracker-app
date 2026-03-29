export default function PageContainer({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 max-w-6xl overflow-x-hidden px-4 py-6 sm:px-6 sm:py-8 lg:py-10 ${className}`}
    >
      {children}
    </div>
  );
}
