import { CARD_CATEGORIES } from "../data/types";
import type { CardCategory, CardStatus, Flashcard } from "../data/types";

type Props = {
  deck: Flashcard[];
  cat: CardCategory | "All";
  idx: number;
  revealed: boolean;
  shakyOnly: boolean;
  knownCount: number;
  shakyCount: number;
  onCat: (cat: CardCategory | "All") => void;
  onReveal: () => void;
  onSkip: (delta: number) => void;
  onMark: (value: CardStatus) => void;
  onShakyOnly: (value: boolean) => void;
};

export function CardsView({
  deck,
  cat,
  idx,
  revealed,
  shakyOnly,
  knownCount,
  shakyCount,
  onCat,
  onReveal,
  onSkip,
  onMark,
  onShakyOnly,
}: Props) {
  const card = deck[idx];
  if (!card) {
    return <p className="muted">No cards in this filter.</p>;
  }

  return (
    <section>
      <p className="progress">
        {knownCount} solid · {shakyCount} shaky · {idx + 1}/{deck.length}
      </p>
      <div className="chips">
        <button
          type="button"
          className={cat === "All" ? "chip active" : "chip"}
          onClick={() => onCat("All")}
        >
          All
        </button>
        {CARD_CATEGORIES.map((name) => (
          <button
            key={name}
            type="button"
            className={cat === name ? "chip active" : "chip"}
            onClick={() => onCat(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {shakyCount > 0 ? (
        <label className="toggle-row">
          <span>Shaky only</span>
          <input
            type="checkbox"
            checked={shakyOnly}
            onChange={(e) => onShakyOnly(e.target.checked)}
          />
        </label>
      ) : null}
      <article className="card">
        <p className="cat">{card.cat}</p>
        <p className="q">{card.q}</p>
        {revealed ? <p className="a">{card.a}</p> : null}
      </article>
      <div className="btn-row">
        <button type="button" className="btn ghost" onClick={() => onSkip(-1)}>
          Back
        </button>
        {!revealed ? (
          <button type="button" className="btn primary" onClick={onReveal}>
            Show answer
          </button>
        ) : (
          <button type="button" className="btn ghost" onClick={() => onSkip(1)}>
            Skip
          </button>
        )}
      </div>
      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onMark("shaky")}>
          Shaky
        </button>
        <button type="button" className="btn primary" onClick={() => onMark("known")}>
          Solid
        </button>
      </div>
    </section>
  );
}
