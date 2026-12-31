import { CARD_KEYS, cardSlots } from "../core/card";

export function layoutCard(panel: HTMLElement) {
  const buttons = [...panel.querySelectorAll<HTMLButtonElement>("button[data-map-action]")];
  if (!buttons.length) return;
  const card = document.createElement("div");
  card.className = "command-card";
  cardSlots(buttons.map(button => button.dataset.mapAction!)).forEach((slot, i) => {
    if (slot < 0) return;
    const button = buttons[i];
    button.dataset.key = CARD_KEYS[slot];
    button.style.gridArea = `${Math.floor(slot / 4) + 1} / ${(slot % 4) + 1}`;
    card.append(button);
  });
  panel.append(card);
}

/** Press the card button under a physical key, whatever the input method types. */
export function pressCardKey(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  if ((event.target as HTMLElement).closest?.("input, select, textarea")) return;
  const key = event.code.replace("Key", "");
  const button = document.querySelector<HTMLButtonElement>(`#rts-command:not([hidden]) [data-key="${key}"]`);
  if (!button) return;
  event.preventDefault();
  button.click();
}
