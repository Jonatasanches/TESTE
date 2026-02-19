type KpiCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
};

export function KpiCard({ title, value, subtitle }: KpiCardProps) {
  return (
    <article className="rounded-xl border bg-white p-4 shadow-sm">
      <h3 className="text-sm text-slate-500">{title}</h3>
      <p className="mt-2 text-2xl font-semibold text-brand">{value}</p>
      {subtitle ? <p className="mt-1 text-xs text-slate-400">{subtitle}</p> : null}
    </article>
  );
}
