import { useEffect, useMemo, useState } from "react";
import { CardsView } from "./components/CardsView";
import { DefsView } from "./components/DefsView";
import { InstallView } from "./components/InstallView";
import { VisualsView } from "./components/VisualsView";
import { DECK } from "./data/deck";
import { DEFINITIONS } from "./data/definitions";
import type { AppState, CardCategory, CardStatus, DefCategory, TabId, VizGroup } from "./data/types";
import { loadState, saveState } from "./lib/storage";

const TABS: Array<{ id: TabId; label: string }> = [
  { id: "cards", label: "Cards" },
  { id: "visuals", label: "Visuals" },
  { id: "defs", label: "Defs" },
  { id: "install", label: "Install" },
];

function filterDeck(state: AppState) {
  const byCat = state.cardCat === "All" ? DECK : DECK.filter((c) => c.cat === state.cardCat);
  const shaky = byCat.filter((c) => state.status[c.id] === "shaky");
  if (state.shakyOnly && shaky.length > 0) {
    return shaky;
  }
  return byCat;
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const deck = useMemo(() => filterDeck(state), [state]);
  const idx = Math.min(state.cardIdx, Math.max(deck.length - 1, 0));
  const knownCount = DECK.filter((c) => state.status[c.id] === "known").length;
  const shakyCount = DECK.filter((c) => state.status[c.id] === "shaky").length;

  const defs = useMemo(() => {
    const needle = state.defQuery.trim().toLowerCase();
    return DEFINITIONS.filter((d) => {
      if (state.defCat !== "All" && d.cat !== state.defCat) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return (
        d.term.toLowerCase().includes(needle) ||
        d.meaning.toLowerCase().includes(needle) ||
        d.cat.toLowerCase().includes(needle)
      );
    });
  }, [state.defCat, state.defQuery]);

  function setTab(tab: TabId) {
    setState((prev) => ({ ...prev, tab }));
  }

  function setCardCat(cardCat: CardCategory | "All") {
    setState((prev) => ({ ...prev, cardCat, cardIdx: 0, revealed: false }));
  }

  function skip(delta: number) {
    const len = Math.max(deck.length, 1);
    const next = (idx + delta + len) % len;
    setState((prev) => ({ ...prev, cardIdx: next, revealed: false }));
  }

  function mark(value: CardStatus) {
    const card = deck[idx];
    if (!card) {
      return;
    }
    setState((prev) => ({
      ...prev,
      status: { ...prev.status, [card.id]: value },
      cardIdx: (idx + 1) % Math.max(deck.length, 1),
      revealed: false,
    }));
  }

  return (
    <div className="app">
      <header className="top">
        <p className="brand">PMP Review</p>
        <h1>Exam pocket deck</h1>
        <p className="muted">Flashcards, visuals, and 100 definitions. Offline on this phone.</p>
      </header>

      {state.tab === "cards" ? (
        <CardsView
          deck={deck}
          cat={state.cardCat}
          idx={idx}
          revealed={state.revealed}
          shakyOnly={state.shakyOnly}
          knownCount={knownCount}
          shakyCount={shakyCount}
          onCat={setCardCat}
          onReveal={() => setState((prev) => ({ ...prev, revealed: true }))}
          onSkip={skip}
          onMark={mark}
          onShakyOnly={(shakyOnly) =>
            setState((prev) => ({ ...prev, shakyOnly, cardIdx: 0, revealed: false }))
          }
        />
      ) : null}

      {state.tab === "visuals" ? (
        <VisualsView
          group={state.vizGroup}
          cover={state.vizCover}
          onGroup={(vizGroup: VizGroup) => setState((prev) => ({ ...prev, vizGroup }))}
          onCover={(vizCover) => setState((prev) => ({ ...prev, vizCover }))}
        />
      ) : null}

      {state.tab === "defs" ? (
        <DefsView
          items={defs}
          cat={state.defCat}
          query={state.defQuery}
          cover={state.defCover}
          onCat={(defCat: DefCategory | "All") => setState((prev) => ({ ...prev, defCat }))}
          onQuery={(defQuery) => setState((prev) => ({ ...prev, defQuery }))}
          onCover={(defCover) => setState((prev) => ({ ...prev, defCover }))}
        />
      ) : null}

      {state.tab === "install" ? <InstallView /> : null}

      <nav className="tab-bar" aria-label="Primary">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={state.tab === tab.id ? "tab active" : "tab"}
            onClick={() => setTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
