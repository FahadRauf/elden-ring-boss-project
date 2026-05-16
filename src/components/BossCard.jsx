function formatRunes(n) {
  if (n == null) return "—";
  return n.toLocaleString();
}

function BossCard({ boss, isDefeated }) {
  return (
    <article className="boss-card">
      <div className="boss-card__image-wrap">
        <img src={boss.image} alt="" className="boss-card__img" />
        <div className="boss-card__overlay" aria-hidden />
        <div className="boss-card__content">
          <h2 className="boss-card__name">{boss.name}</h2>
          <p className="boss-card__area">{boss.area}</p>
        </div>
        {isDefeated && (
          <span className="boss-card__badge">Felled</span>
        )}
      </div>
      <div className="boss-info">
        <span className="runes">{formatRunes(boss.runes)} runes</span>
      </div>
    </article>
  );
}

export default BossCard;
