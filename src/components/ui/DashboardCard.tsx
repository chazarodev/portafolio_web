export default function DashboardCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        bg-dark-accent border border-brand/30 rounded-xl p-6
        shadow-[0_0_20px_rgba(88,166,255,0.05)]
        hover:border-brand hover:shadow-[0_0_25px_rgba(88,166,255,0.15)]
        transition-all duration-300
        ${className}
      `}
    >
      <h3 className="text-light-shades text-xl font-semibold mb-4">
        <span className="text-brand">#</span> {title}
      </h3>

      {children}
    </div>
  );
}