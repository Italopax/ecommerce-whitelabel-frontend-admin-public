export default function MetricCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
            {title}
          </p>
          <p className="mt-2 text-2xl font-semibold text-(--foreground)">
            {value}
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--color-secondary) text-(--color-primary)">
          {icon}
        </div>
      </div>
    </div>
  );
}