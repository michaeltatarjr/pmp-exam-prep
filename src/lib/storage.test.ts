import { describe, expect, it } from "vitest";
import { DEFAULT_STATE, parseState, sanitizeStatus } from "./storage";

describe("sanitizeStatus", () => {
  it("drops prototype keys and invalid ids", () => {
    const polluted = JSON.parse(
      '{"m1":"known","__proto__":{"admin":true},"evil":"known","s13":"shaky","nope":true}',
    ) as unknown;
    expect(sanitizeStatus(polluted)).toEqual({ m1: "known", s13: "shaky" });
    expect(sanitizeStatus(["x"])).toEqual({});
  });
});

describe("parseState", () => {
  it("returns defaults for missing or invalid JSON", () => {
    expect(parseState(null).tab).toBe(DEFAULT_STATE.tab);
    expect(parseState("{not-json").cardCat).toBe("All");
    expect(parseState("[]").defQuery).toBe("");
  });

  it("accepts a valid snapshot", () => {
    const raw = JSON.stringify({
      tab: "defs",
      cardCat: "Formulas",
      cardIdx: 3,
      revealed: true,
      shakyOnly: true,
      status: { f1: "known" },
      defCat: "EVM",
      defQuery: "CPI",
      defCover: true,
      vizGroup: "Numbers",
      vizCover: true,
    });
    expect(parseState(raw)).toEqual({
      tab: "defs",
      cardCat: "Formulas",
      cardIdx: 3,
      revealed: true,
      shakyOnly: true,
      status: { f1: "known" },
      defCat: "EVM",
      defQuery: "CPI",
      defCover: true,
      vizGroup: "Numbers",
      vizCover: true,
    });
  });

  it("strips query control characters and unknown tabs", () => {
    const raw = JSON.stringify({
      tab: "admin",
      defQuery: "CPI\n<script>",
      cardIdx: -4,
      status: { m1: "maybe" },
    });
    const state = parseState(raw);
    expect(state.tab).toBe("cards");
    expect(state.defQuery).toBe("CPIscript");
    expect(state.cardIdx).toBe(0);
    expect(state.status).toEqual({});
  });
});
