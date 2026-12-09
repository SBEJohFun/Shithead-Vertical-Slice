import { describe, expect, it } from "vitest";
import { Game } from "../src/game";

describe("Karte ablegen", () => {
  it("akzeptiert eine höhere Karte", () => {
    const game = new Game();
    expect(game.play(1)).toBe(true);
    expect(game.hand).toHaveLength(2);
    expect(game.pile.at(-1)?.rank).toBe(6);
  });
  it("lehnt eine niedrigere Karte ab", () => {
    const game = new Game();
    expect(game.play(0)).toBe(false);
    expect(game.hand).toHaveLength(3);
    expect(game.pile).toHaveLength(1);
  });
});
