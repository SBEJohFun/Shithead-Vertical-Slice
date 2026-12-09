export type Card = { rank: number; suit: string };

export function canPlay(card: Card, top?: Card): boolean {
  // Vorläufig nur die Grundregel, noch keine Sonderkarten.
  return !top || card.rank >= top.rank;
}

export class Game {
  hand: Card[] = [{rank: 4, suit: "♣"}, {rank: 6, suit: "♥"}, {rank: 8, suit: "♠"}];
  pile: Card[] = [{rank: 5, suit: "♦"}];

  play(index: number): boolean {
    const card = this.hand[index];
    if (!card || !canPlay(card, this.pile.at(-1))) return false;
    this.pile.push(...this.hand.splice(index, 1));
    return true;
  }
}
