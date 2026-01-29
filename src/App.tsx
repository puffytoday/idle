import { useGameState } from './hooks/useGameState';
import { useGameLoop } from './hooks/useGameLoop';
import ResourcePanel from './components/ResourcePanel';
import ClickerZone from './components/ClickerZone';
import BuildingStore from './components/BuildingStore';
import Market from './components/Market';

export function App() {
  const {
    state,
    tick,
    manualGather,
    sellAllOre,
    buyBuilding,
    calculateProduction,
    getCost,
  } = useGameState();

  // Run the game loop every 1000ms (1 second)
  useGameLoop(tick, 1000);

  const pps = calculateProduction(state.buildings);

  return (
    <div className="h-screen w-screen flex flex-col p-4 gap-4 overflow-hidden text-slate-100 bg-slate-900">
      <header className="flex-none pb-2 border-b border-slate-800">
        <h1 className="text-2xl font-black uppercase tracking-widest text-slate-500">
          Galactic <span className="text-amber-500">Miner</span>
        </h1>
      </header>

      <main className="flex-1 flex gap-4 min-h-0">
        {/* Left Column: Interactions */}
        <div className="flex-none w-80 flex flex-col gap-4">
          <ResourcePanel
            ore={state.resources.ore}
            credits={state.resources.credits}
            pps={pps}
          />
          <ClickerZone onMine={manualGather} />
          <Market onSellAll={sellAllOre} oreCount={state.resources.ore} />
        </div>

        {/* Right Column: Buildings Store */}
        <BuildingStore
          buildingsState={state.buildings}
          credits={state.resources.credits}
          onBuy={buyBuilding}
          getCost={getCost}
        />
      </main>
    </div>
  );
}
