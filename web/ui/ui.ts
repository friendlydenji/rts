import { xy } from "../../src/world";

export const el = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
export const h = (s: unknown) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
export const clock = (s: number) =>
  Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
export const val = (id: string) =>
  (document.getElementById(id) as HTMLInputElement | null)?.value ?? "";
export const num = (id: string) => Number(val(id));
export const button = (id: string, label: string, cls = "") =>
  `<button data-action="${id}" class="${cls}">${h(label)}</button>`;
export const input = (
  id: string,
  label: string,
  v: string | number,
  type = "text",
  attrs = "",
) =>
  `<label>${label}<input id="${id}" type="${type}" value="${h(v)}" ${attrs}></label>`;
export const select = (
  id: string,
  label: string,
  list: readonly (string | [string, string])[],
  v = "",
) =>
  `<label>${label}<select id="${id}">${list
    .map((e) => {
      const [key, text] = typeof e === "string" ? [e, e] : e;
      return `<option value="${h(key)}" ${key === v ? "selected" : ""}>${h(text)}</option>`;
    })
    .join("")}</select></label>`;
export const numberBox = (id: string, label: string, n: number) =>
  input(id, label, n, "number", 'min="0" max="999"');
export const row = (...a: string[]) =>
  '<div class="row">' + a.join("") + "</div>";
export const stat = (n: string, v: unknown) =>
  '<div class="stat">' + h(n) + "<b>" + h(v) + "</b></div>";
export const entries = (a: string[]) =>
  a.map((t) => '<div class="entry">' + t + "</div>").join("");
export function coords(at: number) {
  const { x, z } = xy(at);
  return (
    String.fromCharCode(65 + Math.floor(x / 10)) +
    String(x % 10) +
    " · " +
    (z + 1)
  );
}
