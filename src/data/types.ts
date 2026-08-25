export const CARD_CATEGORIES = [
  "Mindset",
  "Situational",
  "Agile",
  "Predictive",
  "Formulas",
  "Test-taking",
] as const;

export type CardCategory = (typeof CARD_CATEGORIES)[number];

export type Flashcard = {
  id: string;
  cat: CardCategory;
  q: string;
  a: string;
};

export type CardStatus = "known" | "shaky";

export const DEF_CATEGORIES = [
  "EVM",
  "Estimating",
  "Schedule",
  "Scope",
  "Quality",
  "Risk",
  "Agile",
  "People",
  "Change",
  "Procurement",
] as const;

export type DefCategory = (typeof DEF_CATEGORIES)[number];

export type Def = {
  term: string;
  meaning: string;
  cat: DefCategory;
};

export const TAB_IDS = ["cards", "visuals", "defs", "install"] as const;
export type TabId = (typeof TAB_IDS)[number];

export const VIZ_GROUPS = ["Sequence", "Numbers", "Agile", "People"] as const;
export type VizGroup = (typeof VIZ_GROUPS)[number];

export type AppState = {
  tab: TabId;
  cardCat: CardCategory | "All";
  cardIdx: number;
  revealed: boolean;
  shakyOnly: boolean;
  status: Record<string, CardStatus>;
  defCat: DefCategory | "All";
  defQuery: string;
  defCover: boolean;
  vizGroup: VizGroup;
  vizCover: boolean;
};
