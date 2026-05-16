import { useState, useEffect, useCallback, useMemo } from "react";

const KEY_DEFEATED = "eldenBossTracker.defeated";
const KEY_NOTES = "eldenBossTracker.notes";

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function useBossStorage(totalBosses) {
  const [defeated, setDefeated] = useState(() => loadJson(KEY_DEFEATED, {}));
  const [notes, setNotes] = useState(() => loadJson(KEY_NOTES, {}));

  useEffect(() => {
    localStorage.setItem(KEY_DEFEATED, JSON.stringify(defeated));
  }, [defeated]);

  useEffect(() => {
    localStorage.setItem(KEY_NOTES, JSON.stringify(notes));
  }, [notes]);

  const toggleDefeated = useCallback((id) => {
    setDefeated((d) => ({ ...d, [id]: !d[id] }));
  }, []);

  const isDefeated = useCallback((id) => !!defeated[id], [defeated]);

  const setNote = useCallback((id, text) => {
    setNotes((n) => ({ ...n, [id]: text }));
  }, []);

  const getNote = useCallback((id) => notes[id] ?? "", [notes]);

  const defeatedCount = useMemo(
    () => Object.values(defeated).filter(Boolean).length,
    [defeated]
  );

  return {
    defeated,
    toggleDefeated,
    isDefeated,
    notes,
    setNote,
    getNote,
    defeatedCount,
    totalBosses,
  };
}
