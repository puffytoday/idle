interface MarketProps {
  onSellAll: () => void;
  oreCount: number;
}

export default function Market({ onSellAll, oreCount }: MarketProps) {
  const canSell = oreCount >= 1;

  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700">
      <h2 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">
        Market
      </h2>
      <button
        onClick={onSellAll}
        disabled={!canSell}
        className={`
          w-full py-3 px-4 rounded font-bold text-white transition-colors
          ${
            canSell
              ? 'bg-emerald-600 hover:bg-emerald-500 shadow-lg'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }
        `}
      >
        SELL ALL ORE
      </button>
      <p className="text-xs text-slate-500 mt-2 text-center">
        Exchange Rate: 1 Ore = 1 Credit
      </p>
    </div>
  );
}
