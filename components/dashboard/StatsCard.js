import Card from "@/components/ui/Card";

export default function StatsCard({ label, value, description }) {
  return (
    <Card className="flex min-h-[7.5rem] flex-col justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">{value}</p>
        {description ? <p className="mt-2 text-xs text-slate-500">{description}</p> : null}
      </div>
    </Card>
  );
}
