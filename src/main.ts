import { Game } from "./game";
import "./style.css";

let game = new Game();
const hand = document.querySelector<HTMLDivElement>("#hand")!;
const pile = document.querySelector<HTMLParagraphElement>("#pile")!;
const status = document.querySelector<HTMLParagraphElement>("#status")!;

function render() {
  const top = game.pile.at(-1);
  pile.textContent = top ? top.rank + top.suit : "Leer";
  hand.replaceChildren();
  game.hand.forEach((card, index) => {
    const button = document.createElement("button");
    button.textContent = card.rank + card.suit;
    button.addEventListener("click", () => {
      status.textContent = game.play(index) ? "Karte abgelegt." : "Diese Karte ist zu niedrig.";
      render();
    });
    hand.append(button);
  });
}

document.querySelector("#reset")!.addEventListener("click", () => {
  game = new Game();
  status.textContent = "";
  render();
});
render();
