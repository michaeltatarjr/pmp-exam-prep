import { CARD_CATEGORIES, DEF_CATEGORIES, TAB_IDS, VIZ_GROUPS } from "../data/types";
import type {
  AppState,
  CardCategory,
  CardStatus,
  DefCategory,
  TabId,
  VizGroup,
} from "../data/types";

export const STORAGE_KEY = "pmp-review:v1";
const CARD_ID = /^[a-z][0-9]{1,3}$/i;
const QUERY_MAX = 80;

export const DEFAULT_STATE: AppState = {
  tab: "cards",
  cardCat: "All",
  cardIdx: 0,
  revealed: false,
  shakyOnly: false,
  status: {},
  defCat: "All",
  defQuery: "",
  defCover: false,
  vizGroup: "Sequence",
  vizCover: false,
};

function isTab(value: unknown): value is TabId {
  return typeof value === "string" && (TAB_IDS as readonly string[]).includes(value);
}

function isCardCat(value: unknown): value is CardCategory | "All" {
  return value === "All" || (typeof value === "string" && (CARD_CATEGORIES as readonly string[]).includes(value));
}

function isDefCat(value: unknown): value is DefCategory | "All" {
  return value === "All" || (typeof value === "string" && (DEF_CATEGORIES as readonly string[]).includes(value));
}

function isVizGroup(value: unknown): value is VizGroup {
  return typeof value === "string" && (VIZ_GROUPS as readonly string[]).includes(value);
}

function isStatus(value: unknown): value is CardStatus {
  return value === "known" || value === "shaky";
}

export function sanitizeStatus(value: unknown): Record<string, CardStatus> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  const source = value as Record<string, unknown>;
  const next: Record<string, CardStatus> = {};
  for (const key of Object.keys(source)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue;
    }
    if (!CARD_ID.test(key)) {
      continue;
    }
    if (isStatus(source[key])) {
      next[key] = source[key];
    }
  }
  return next;
}

function sanitizeQuery(value: unknown): string {
  if (typeof value !== "string") {
    return "";
  }
  return value.replace(/[\u0000-\u001f<>]/g, "").slice(0, QUERY_MAX);
}

function sanitizeIndex(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.min(Math.floor(value), 500);
}

export function parseState(raw: string | null): AppState {
  if (!raw) {
    return { ...DEFAULT_STATE, status: {} };
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ...DEFAULT_STATE, status: {} };
    }
    const record = parsed as Record<string, unknown>;
    return {
      tab: isTab(record.tab) ? record.tab : DEFAULT_STATE.tab,
      cardCat: isCardCat(record.cardCat) ? record.cardCat : DEFAULT_STATE.cardCat,
      cardIdx: sanitizeIndex(record.cardIdx),
      revealed: record.revealed === true,
      shakyOnly: record.shakyOnly === true,
      status: sanitizeStatus(record.status),
      defCat: isDefCat(record.defCat) ? record.defCat : DEFAULT_STATE.defCat,
      defQuery: sanitizeQuery(record.defQuery),
      defCover: record.defCover === true,
      vizGroup: isVizGroup(record.vizGroup) ? record.vizGroup : DEFAULT_STATE.vizGroup,
      vizCover: record.vizCover === true,
    };
  } catch {
    return { ...DEFAULT_STATE, status: {} };
  }
}

export function loadState(): AppState {
  try {
    return parseState(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return { ...DEFAULT_STATE, status: {} };
  }
}

export function saveState(state: AppState): void {
  try {
    const payload = JSON.stringify(parseState(JSON.stringify(state)));
    window.localStorage.setItem(STORAGE_KEY, payload);
  } catch {
    // Quota or private-mode failures should not crash the UI.
  }
}
