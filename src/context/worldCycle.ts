import { createContext, useContext } from 'react';
import type { HeroWorldId } from '../data/heroWorlds';

export interface WorldContextValue {
  currentWorld: HeroWorldId;
  previousWorld: HeroWorldId | null;
}

export const WorldContext = createContext<WorldContextValue>({
  currentWorld: 'earth',
  previousWorld: null,
});

export function useWorldCycle(): WorldContextValue {
  return useContext(WorldContext);
}
