import { createContext, useContext } from "react";
import { useBossStorage } from "../hooks/useBossStorage";
import { TOTAL_BOSSES } from "../utils/bossData";

const BossStorageContext = createContext(null);

export function BossStorageProvider({ children }) {
  const value = useBossStorage(TOTAL_BOSSES);
  return (
    <BossStorageContext.Provider value={value}>
      {children}
    </BossStorageContext.Provider>
  );
}

export function useBossStorageContext() {
  const ctx = useContext(BossStorageContext);
  if (!ctx) {
    throw new Error(
      "useBossStorageContext must be used within BossStorageProvider"
    );
  }
  return ctx;
}
