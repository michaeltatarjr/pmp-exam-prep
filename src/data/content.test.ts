import { describe, expect, it } from "vitest";
import { DECK } from "../data/deck";
import { DEF_COUNT, DEFINITIONS } from "../data/definitions";

describe("content", () => {
  it("ships a unique flashcard deck with storage-safe ids", () => {
    const id = /^[a-z][0-9]{1,3}$/i;
    expect(DECK.length).toBeGreaterThan(80);
    expect(new Set(DECK.map((c) => c.id)).size).toBe(DECK.length);
    for (const card of DECK) {
      expect(id.test(card.id)).toBe(true);
    }
  });

  it("ships 100 definitions", () => {
    expect(DEFINITIONS.length).toBe(100);
    expect(DEF_COUNT).toBe(100);
  });
});
