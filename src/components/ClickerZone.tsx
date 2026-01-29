interface ClickerZoneProps {
  onMine: () => void;
}

export default function ClickerZone({ onMine }: ClickerZoneProps) {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-800 rounded-lg shadow-lg border border-slate-700">
      <button
        onClick={onMine}
        className="
            group relative
            w-48 h-48 rounded-full 
            bg-slate-700 hover:bg-slate-600 active:bg-slate-800 
            border-4 border-slate-900 
            shadow-[0_0_20px_rgba(0,0,0,0.5)] 
            transition-all duration-100 ease-in-out
            active:scale-95
        "
      >
        <span className="text-3xl font-black text-slate-300 drop-shadow-md group-hover:text-white">
          BEDROCK
        </span>
        <div className="absolute inset-0 rounded-full bg-linear-to-t from-black/20 to-transparent pointer-events-none"></div>
      </button>
      <p className="mt-4 text-slate-400 text-sm">Click to mine Ore manually</p>
    </div>
  );
}
