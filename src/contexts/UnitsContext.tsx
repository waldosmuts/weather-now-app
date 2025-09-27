import { createContext, useContext, useState } from 'react';
import type { Units } from '../types/weather';

interface UnitsContextValue {
  units: Units;
  setUnits: (u: Units) => void;
}

const UnitsContext = createContext<UnitsContextValue | undefined>(undefined);

export function UnitsProvider({ children }: { children: React.ReactNode }) {
  const [units, setUnits] = useState<Units>({
    type: 'metric',
    temp: 'ce',
    wind: 'km',
    preci: 'mm',
  });

  return (
    <UnitsContext.Provider value={{ units, setUnits }}>
      {children}
    </UnitsContext.Provider>
  );
}

export function useUnits() {
  const ctx = useContext(UnitsContext);
  if (!ctx) throw new Error('useUnits must be used inside UnitsProvider');
  return ctx;
}
