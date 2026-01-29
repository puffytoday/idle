interface ResourcePanelProps {
  ore: number;
  credits: number;
  pps: number;
}

export default function ResourcePanel({
  ore,
  credits,
  pps,
}: ResourcePanelProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return Math.floor(num).toString();
  };

  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 flex flex-col gap-2">
      <h2 className="text-slate-400 text-sm font-bold uppercase tracking-wider">
        Resources
      </h2>
      <div className="text-amber-500 text-2xl font-mono relative">
        {formatNumber(ore)} <span className="text-sm">Ore</span>
        <span className="absolute right-0 text-xs text-slate-500 top-2">
          +{formatNumber(pps)}/s
        </span>
      </div>
      <div className="text-emerald-500 text-2xl font-mono">
        {formatNumber(credits)} <span className="text-sm">Credits</span>
      </div>
    </div>
  );
}
