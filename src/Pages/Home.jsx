import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BossCard from "../components/BossCard";
import {
  BOSS_LIST,
  getFilterOptions,
  bossMatchesFilters,
} from "../utils/bossData";
import { useBossStorageContext } from "../context/BossStorageContext";

function Home() {
  const { defeatedCount, totalBosses, isDefeated } = useBossStorageContext();
  const { areas, strengths, weaknesses } = useMemo(
    () => getFilterOptions(BOSS_LIST),
    []
  );
  const [area, setArea] = useState("");
  const [strength, setStrength] = useState("");
  const [weakness, setWeakness] = useState("");

  const filtered = useMemo(
    () =>
      BOSS_LIST.filter((b) =>
        bossMatchesFilters(b, { area, strength, weakness })
      ),
    [area, strength, weakness]
  );

  const progressPct = totalBosses
    ? Math.round((defeatedCount / totalBosses) * 1000) / 10
    : 0;

  return (
    <div className="home">
      <section className="progress-section" aria-label="Overall progress">
        <div className="progress-header">
          <h1 className="page-title">Bosses</h1>
          <p className="progress-count">
            {defeatedCount} / {totalBosses} defeated
          </p>
        </div>
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={defeatedCount}
          aria-valuemin={0}
          aria-valuemax={totalBosses}
          aria-label="Defeated bosses"
        >
          <div
            className="progress-bar__fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="progress-pct">{progressPct}%</p>
      </section>

      <section className="filters" aria-label="Filters">
        <div className="filters__row">
          <label className="filter-field">
            <span>Area</span>
            <select
              className="filter-select"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              <option value="">All areas</option>
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-field">
            <span>Strength</span>
            <select
              className="filter-select"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
            >
              <option value="">All strengths</option>
              {strengths.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-field">
            <span>Weakness</span>
            <select
              className="filter-select"
              value={weakness}
              onChange={(e) => setWeakness(e.target.value)}
            >
              <option value="">All weaknesses</option>
              {weaknesses.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="filter-meta">
          Showing {filtered.length} of {BOSS_LIST.length} bosses
        </p>
      </section>

      <div className="grid">
        {filtered.map((boss) => (
          <Link
            key={boss.id}
            to={`/boss/${boss.id}`}
            className="grid-card-link"
          >
            <BossCard boss={boss} isDefeated={isDefeated(boss.id)} />
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="empty-filters">No bosses match these filters.</p>
      )}
    </div>
  );
}

export default Home;
