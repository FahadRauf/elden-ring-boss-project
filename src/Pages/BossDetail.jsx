import { useParams, Link } from "react-router-dom";
import { BOSS_LIST, phaseTitle } from "../utils/bossData";
import { useBossStorageContext } from "../context/BossStorageContext";

function TagList({ label, items, kind }) {
  if (!items?.length) return null;
  return (
    <div className="tag-section">
      <h2 className="section-heading">{label}</h2>
      <div className="tag-list">
        {items.map((t) => (
          <span key={t} className={`tag tag--${kind}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function HpBlock({ boss }) {
  const hasPhaseHp = boss.phases?.some((p) => p.hp != null);
  if (hasPhaseHp) {
    return (
      <div className="stat-block">
        <h2 className="section-heading">HP / phases</h2>
        <ul className="hp-list">
          {boss.phases.map((p, i) => {
            if (p.hp == null) return null;
            return (
              <li key={i}>
                <span className="hp-list__phase">{phaseTitle(p, i)}</span>
                <span className="hp-list__val">{p.hp.toLocaleString()}</span>
              </li>
            );
          })}
        </ul>
        {boss.hp != null && (
          <p className="hp-total">Combined reference HP: {boss.hp.toLocaleString()}</p>
        )}
      </div>
    );
  }
  if (boss.hp != null) {
    return (
      <p className="stat-line">
        <span className="stat-line__label">HP</span>
        <span className="stat-line__value">{boss.hp.toLocaleString()}</span>
      </p>
    );
  }
  return null;
}

function BossDetail() {
  const { id } = useParams();
  const boss = BOSS_LIST.find((b) => b.id === id);
  const {
    toggleDefeated,
    isDefeated,
    getNote,
    setNote,
  } = useBossStorageContext();

  if (!boss) {
    return (
      <div className="not-found">
        <p className="not-found__msg">Boss not found</p>
        <Link to="/" className="back-link back-link--prominent">
          ← Return to all bosses
        </Link>
      </div>
    );
  }

  const phaseRows = boss.phases?.map((phase, i) => {
    const s = phase.strengths;
    const w = phase.weaknesses;
    if (!s?.length && !w?.length) return null;
    return (
      <div key={`${boss.id}-phase-${i}`} className="boss-phase">
        <h2 className="boss-phase__title">{phaseTitle(phase, i)}</h2>
        <TagList label="Strengths" items={s} kind="strength" />
        <TagList label="Weaknesses" items={w} kind="weakness" />
      </div>
    );
  });

  return (
    <article className="boss-detail">
      <header className="boss-banner">
        <div className="boss-banner__media">
          <img
            className="boss-banner__img"
            src={boss.image}
            alt=""
            decoding="async"
          />
          <div className="boss-banner__gradient" aria-hidden />
        </div>
        <div className="boss-banner__headline">
          <Link to="/" className="back-link">
            ← All bosses
          </Link>
          <h1 className="boss-banner__title">{boss.name}</h1>
        </div>
      </header>

      <div className="boss-detail__body">
        <p className="stat-line stat-line--large">
          <span className="stat-line__label">Area</span>
          <span className="stat-line__value">{boss.area}</span>
        </p>

        <p className="stat-line">
          <span className="stat-line__label">Runes</span>
          <span className="stat-line__value">
            {boss.runes != null ? boss.runes.toLocaleString() : "—"}
          </span>
        </p>

        <HpBlock boss={boss} />

        <div className="resistances">
          <TagList
            label="Strengths"
            items={boss.strengths}
            kind="strength"
          />
          <TagList
            label="Weaknesses"
            items={boss.weaknesses}
            kind="weakness"
          />
        </div>

        {phaseRows}

        <div className="defeated-block">
          <label className="defeated-toggle">
            <input
              type="checkbox"
              className="defeated-toggle__input"
              checked={isDefeated(boss.id)}
              onChange={() => toggleDefeated(boss.id)}
            />
            <span className="defeated-toggle__ui" />
            <span className="defeated-toggle__text">Mark as defeated</span>
          </label>
        </div>

        <div className="notes-block">
          <label className="notes-block__label" htmlFor="boss-notes">
            Notes
          </label>
          <textarea
            id="boss-notes"
            className="boss-notes"
            value={getNote(boss.id)}
            onChange={(e) => setNote(boss.id, e.target.value)}
            placeholder="look out for waterfowl dance"
            rows={4}
            spellCheck
          />
        </div>
      </div>
    </article>
  );
}

export default BossDetail;
