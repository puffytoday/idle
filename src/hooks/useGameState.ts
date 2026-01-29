import { useState, useCallback } from 'react';
import { buildings, initialState, type GameState } from '../data/gameConfig';

export function useGameState() {
  const [state, setState] = useState<GameState>(initialState);

  const calculateProduction = useCallback(
    (currentBuildings: Record<string, number>) => {
      let pps = 0;
      buildings.forEach((b) => {
        pps += (currentBuildings[b.id] || 0) * b.baseProduction;
      });
      return pps;
    },
    [],
  );

  const tick = useCallback(() => {
    setState((prevState) => {
      const pps = calculateProduction(prevState.buildings);
      const newOre = prevState.resources.ore + pps;

      return {
        ...prevState,
        resources: {
          ...prevState.resources,
          ore: newOre,
        },
      };
    });
  }, [calculateProduction]);

  const manualGather = useCallback(() => {
    setState((prev) => ({
      ...prev,
      resources: {
        ...prev.resources,
        ore: prev.resources.ore + 1,
      },
    }));
  }, []);

  const sellAllOre = useCallback(() => {
    setState((prev) => {
      const oreToSell = Math.floor(prev.resources.ore);
      if (oreToSell <= 0) return prev;

      return {
        ...prev,
        resources: {
          ore: prev.resources.ore - oreToSell,
          credits: prev.resources.credits + oreToSell,
        },
      };
    });
  }, []);

  const buyBuilding = useCallback((buildingId: string) => {
    const building = buildings.find((b) => b.id === buildingId);
    if (!building) return;

    setState((prev) => {
      const currentCount = prev.buildings[buildingId] || 0;
      const cost = Math.floor(building.baseCost * Math.pow(1.15, currentCount));

      if (prev.resources.credits >= cost) {
        return {
          ...prev,
          resources: {
            ...prev.resources,
            credits: prev.resources.credits - cost,
          },
          buildings: {
            ...prev.buildings,
            [buildingId]: currentCount + 1,
          },
        };
      }
      return prev;
    });
  }, []);

  const getCost = (buildingId: string, currentCount: number) => {
    const building = buildings.find((b) => b.id === buildingId);
    if (!building) return 0;
    return Math.floor(building.baseCost * Math.pow(1.15, currentCount));
  };

  return {
    state,
    tick,
    manualGather,
    sellAllOre,
    buyBuilding,
    calculateProduction,
    getCost,
  };
}
