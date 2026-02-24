'use client';

import { createContext, useContext, useState } from 'react';

const GlobalContext = createContext<any>(null);

export function ContextProvider({ children }: { children: React.ReactNode }) {
  const [storeConfig, setStoreConfig] = useState(null);

  return (
    <GlobalContext.Provider value={{ storeConfig, setStoreConfig }}>
      {children}
    </GlobalContext.Provider>
  );
}

export const useGlobalContext = () => useContext(GlobalContext);