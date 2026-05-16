import data from "../bosses.json";

export const BOSS_LIST = data.bosses;
export const TOTAL_BOSSES = BOSS_LIST.length;

export function allStrengthsForBoss(boss) {
  const set = new Set();
  (boss.strengths || []).forEach((s) => set.add(s));
  boss.phases?.forEach((p) => p.strengths?.forEach((s) => set.add(s)));
  return [...set].sort((a, b) => a.localeCompare(b));
}

export function allWeaknessesForBoss(boss) {
  const set = new Set();
  (boss.weaknesses || []).forEach((w) => set.add(w));
  boss.phases?.forEach((p) => p.weaknesses?.forEach((w) => set.add(w)));
  return [...set].sort((a, b) => a.localeCompare(b));
}

function addUniqueToSet(arr, set) {
  (arr || []).forEach((x) => set.add(x));
}

export function getFilterOptions(bosses) {
  const areas = new Set();
  const strengths = new Set();
  const weaknesses = new Set();
  bosses.forEach((b) => {
    areas.add(b.area);
    addUniqueToSet(allStrengthsForBoss(b), strengths);
    addUniqueToSet(allWeaknessesForBoss(b), weaknesses);
  });
  return {
    areas: [...areas].sort((a, b) => a.localeCompare(b)),
    strengths: [...strengths].sort((a, b) => a.localeCompare(b)),
    weaknesses: [...weaknesses].sort((a, b) => a.localeCompare(b)),
  };
}

export function bossMatchesFilters(boss, { area, strength, weakness }) {
  if (area && boss.area !== area) return false;
  if (strength && !allStrengthsForBoss(boss).includes(strength)) return false;
  if (weakness && !allWeaknessesForBoss(boss).includes(weakness)) return false;
  return true;
}

export function phaseTitle(phase, index) {
  if (phase.name) return phase.name;
  if (phase.phase != null) return `Phase ${phase.phase}`;
  return `Phase ${index + 1}`;
}
