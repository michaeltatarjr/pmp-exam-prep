import { DEF_CATEGORIES } from "../data/types";
import type { Def, DefCategory } from "../data/types";

type Props = {
  items: Def[];
  cat: DefCategory | "All";
  query: string;
  cover: boolean;
  onCat: (cat: DefCategory | "All") => void;
  onQuery: (query: string) => void;
  onCover: (cover: boolean) => void;
};

export function DefsView({ items, cat, query, cover, onCat, onQuery, onCover }: Props) {
  return (
    <section>
      <p className="muted">
        Cover meanings and recite from the term. Start with EVM and Estimating for
        CPI, SPI, O, M, and P.
      </p>
      <input
        className="search"
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Search, e.g. CPI"
        enterKeyHint="search"
        autoCapitalize="off"
        autoCorrect="off"
      />
      <div className="chips">
        <button
          type="button"
          className={cat === "All" ? "chip active" : "chip"}
          onClick={() => onCat("All")}
        >
          All
        </button>
        {DEF_CATEGORIES.map((name) => (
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
      <label className="toggle-row">
        <span>Cover meanings</span>
        <input
          type="checkbox"
          checked={cover}
          onChange={(e) => onCover(e.target.checked)}
        />
      </label>
      <ul className="def-list">
        {items.map((d) => (
          <li key={`${d.cat}-${d.term}`}>
            <strong>
              {d.term}
              <span className="muted"> · {d.cat}</span>
            </strong>
            {cover ? null : <p>{d.meaning}</p>}
          </li>
        ))}
      </ul>
      {items.length === 0 ? <p className="muted">No matches.</p> : null}
    </section>
  );
}
