type ProgressRingProps = {
  value: number;
  label: string;
};

export default function ProgressRing({ value, label }: ProgressRingProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid size-16 place-items-center rounded-full" style={{ background: `conic-gradient(#D89AAE ${value * 3.6}deg, rgba(255,255,255,0.12) 0deg)` }}>
        <div className="grid size-12 place-items-center rounded-full bg-night-900 text-sm font-semibold text-white theme-light:bg-white theme-light:text-slate-950">
          {value}%
        </div>
      </div>
      <div>
        <p className="font-medium text-white theme-light:text-slate-950">{label}</p>
        <p className="text-sm text-white/55 theme-light:text-slate-600">completion</p>
      </div>
    </div>
  );
}
