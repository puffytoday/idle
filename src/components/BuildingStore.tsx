import { buildings } from '../data/gameConfig';

interface BuildingStoreProps {
  buildingsState: Record<string, number>;
  credits: number;
  onBuy: (id: string) => void;
  getCost: (id: string, count: number) => number;
}

export default function BuildingStore({
  buildingsState,
  credits,
  onBuy,
  getCost,
}: BuildingStoreProps) {
  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 flex-1 overflow-y-auto">
      <h2 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-4">
        Production Upgrades
      </h2>
      <div className="flex flex-col gap-3">
        {buildings.map((b) => {
          const count = buildingsState[b.id] || 0;
          const currentCost = getCost(b.id, count);
          const canAfford = credits >= currentCost;

          return (
            <button
              key={b.id}
              onClick={() => onBuy(b.id)}
              disabled={!canAfford}
              className={`
                flex items-center justify-between p-3 rounded border text-left transition-all
                ${
                  canAfford
                    ? 'bg-slate-700 border-slate-600 hover:bg-slate-600 hover:border-slate-500 text-slate-200'
                    : 'bg-slate-800/50 border-slate-700/50 text-slate-600 cursor-not-allowed'
                }
              `}
            >
              <div>
                <div className="font-bold">{b.name}</div>
                <div className="text-xs opacity-70">
                  Prod: {b.baseProduction}/s
                </div>
                <div className="text-xs opacity-50 italic mt-1">
                  {b.description}
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`font-mono ${canAfford ? 'text-emerald-400' : 'text-slate-600'}`}
                >
                  {currentCost.toLocaleString()} Cr
                </div>
                <div className="text-xs text-slate-500">Owned: {count}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
