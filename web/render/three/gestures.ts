import * as T from "three";
import { zoomDirection } from "../../core/camera";
import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/** What the gesture handlers need from the board. */
export type GestureHost = {
  canvas: HTMLCanvasElement;
  controls: OrbitControls;
  camera: T.PerspectiveCamera;
  /** The rubber band drawn while selecting. */
  box: HTMLElement;
  placing: () => boolean;
  forming: () => boolean;
  form: (from: number, to: number) => void;
  /** True while the camera follows a formation in command mode. */
  commanding: () => boolean;
  /** True once a map is loaded. */
  mapped: () => boolean;
  /** True while a campaign is running. */
  playing: () => boolean;
  at: (x: number, y: number) => number | undefined;
  boxSelect: (
    a: number,
    b: number,
    x: number,
    y: number,
    shift: boolean,
  ) => void;
  rayAt: (x: number, y: number) => T.Vector3 | undefined;
  planeAt: (x: number, y: number, height: number) => T.Vector3 | null;
  translate: (delta: T.Vector3) => void;
  nearLimit: () => number;
  mapLimit: (direction: T.Vector3) => number;
  left: (at: number, x: number, y: number, shift: boolean) => void;
  right: (at: number | undefined, x: number, y: number) => void;
  hovering: () => boolean;
  hover: (at: number | undefined, point?: { x: number; y: number }) => void;
  redraw: () => void;
  /** The parchment chart covers the map. */
  chartOpen: () => boolean;
  chartClick: (x: number, y: number) => void;
  /** Push the view toward an edge: -1 to 1 on each axis, 0 when away from the edges. */
  edge: (x: number, y: number) => void;
  stopFlight: () => void;
};

/**
 * Mouse and wheel handling for the map: wheel zoom toward the cursor, middle or
 * double-click-and-hold panning, a cursor held at the edge of the map pushing
 * the view, Alt-drag rotation, box selection, and left and right clicks that
 * become orders. While the parchment chart covers the map a click flies to
 * that place instead. Touch input is left to OrbitControls.
 */
export class Gestures {
  private drag?: {
    id: number;
    button: number;
    x: number;
    y: number;
    pan: boolean;
    moved: boolean;
    shift: boolean;
  };
  private lastClick?: { x: number; y: number; time: number };
  private clickTimer?: number;
  constructor(private readonly host: GestureHost) {
    const canvas = host.canvas;
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    canvas.addEventListener(
      "pointerdown",
      (e) => {
        if (!host.chartOpen()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.pointerType === "mouse" && e.button === 0)
          host.chartClick(e.clientX, e.clientY);
      },
      true,
    );
    // The edge is the edge of the window, not of the canvas: the title bar
    // above the map counts as the top edge, and a cursor that slips out of the
    // window while pushing keeps pushing until it comes back or the page loses focus.
    const BAND = 36;
    let pushing = { x: 0, y: 0 };
    const push = (x: number, y: number) => {
      pushing = { x, y };
      host.edge(x, y);
    };
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || e.buttons) return push(0, 0);
      const target = e.target;
      if (
        target !== canvas &&
        !(target instanceof Element && target.closest("header"))
      )
        return push(0, 0);
      const ramp = (distance: number) =>
        T.MathUtils.clamp((BAND - distance) / BAND, 0, 1);
      push(
        ramp(window.innerWidth - 1 - e.clientX) - ramp(e.clientX),
        ramp(e.clientY) - ramp(window.innerHeight - 1 - e.clientY),
      );
    });
    // Leaving through the title bar means heading for the browser's own controls.
    document.documentElement.addEventListener("pointerleave", () =>
      push(pushing.x, Math.min(0, pushing.y)),
    );
    window.addEventListener("blur", () => push(0, 0));
    document.addEventListener("visibilitychange", () => push(0, 0));
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (host.commanding() || !host.mapped()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        host.stopFlight();
        const anchor = host.rayAt(e.clientX, e.clientY);
        const angle = host.camera.position
          .clone()
          .sub(host.controls.target)
          .normalize();
        const old = host.controls.getDistance();
        const oldLimit = host.mapLimit(angle);
        const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 180 : 1);
        const requested = Math.max(host.nearLimit(), old * Math.exp(delta * 0.0015));
        const direction = new T.Vector3().copy(zoomDirection(angle, requested, host.camera.fov));
        const limit = host.mapLimit(direction);
        const distance = Math.min(requested, limit);
        host.camera.position.copy(host.controls.target).addScaledVector(direction, distance);
        // The anchor ray must use the new tilt in this same event.
        host.camera.lookAt(host.controls.target);
        const blend = T.MathUtils.smoothstep(distance / limit, 0.67, 1);
        if (anchor && distance < limit) {
          const next = host.planeAt(e.clientX, e.clientY, anchor.y);
          if (next) host.translate(anchor.sub(next).multiplyScalar(1 - blend));
        }
        if (distance > old && blend > 0) {
          const oldBlend = T.MathUtils.smoothstep(old / oldLimit, 0.67, 1);
          host.translate(
            host.controls.target
              .clone()
              .multiplyScalar(
                -(blend - oldBlend) / Math.max(0.001, 1 - oldBlend),
              ),
          );
        }
        if (distance >= limit)
          host.translate(host.controls.target.clone().negate());
        host.redraw();
      },
      { capture: true, passive: false },
    );
    canvas.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType !== "mouse" || e.button > 2) return;
        host.stopFlight();
        const now = performance.now(),
          previous = this.lastClick;
        const double =
          e.button === 0 &&
          !e.altKey &&
          !host.placing() && !host.forming() &&
          previous &&
          now - previous.time <= 300 &&
          Math.hypot(e.clientX - previous.x, e.clientY - previous.y) <= 6;
        if (double) {
          window.clearTimeout(this.clickTimer);
          this.lastClick = undefined;
        }
        if (e.altKey && e.button === 0)
          host.controls.mouseButtons.LEFT = T.MOUSE.ROTATE;
        this.drag = {
          id: e.pointerId,
          button: e.button,
          x: e.clientX,
          y: e.clientY,
          pan: e.button === 1 || Boolean(double),
          moved: false,
          shift: e.shiftKey,
        };
        canvas.setPointerCapture(e.pointerId);
      },
      true,
    );
    canvas.addEventListener("pointermove", (e) => {
      const g = this.drag;
      if (!g) {
        if (host.hovering()) {
          const point = { x: e.clientX, y: e.clientY };
          host.hover(host.placing() ? host.at(point.x, point.y) : undefined, point);
        }
        return;
      }
      if (g.id !== e.pointerId) return;
      if (!g.moved && Math.hypot(e.clientX - g.x, e.clientY - g.y) <= 6) return;
      g.moved = true;
      if (g.pan && !host.commanding()) {
        const from = host.planeAt(g.x, g.y, host.controls.target.y);
        const to = host.planeAt(e.clientX, e.clientY, host.controls.target.y);
        if (from && to) host.translate(from.sub(to));
        g.x = e.clientX;
        g.y = e.clientY;
      } else if (
        g.button === 0 &&
        !e.altKey &&
        !host.placing() &&
        !host.commanding()
      ) {
        const r = canvas.getBoundingClientRect(),
          style = host.box.style;
        style.display = "block";
        if (host.forming()) {
          const dx = e.clientX - g.x, dy = e.clientY - g.y;
          style.left = g.x - r.left + "px";
          style.top = g.y - r.top + "px";
          style.width = Math.hypot(dx, dy) + "px";
          style.height = "2px";
          style.transformOrigin = "left center";
          style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
          return;
        }
        style.transform = "";
        style.left = Math.min(g.x, e.clientX) - r.left + "px";
        style.top = Math.min(g.y, e.clientY) - r.top + "px";
        style.width = Math.abs(g.x - e.clientX) + "px";
        style.height = Math.abs(g.y - e.clientY) + "px";
      }
    });
    canvas.addEventListener("pointerup", (e) => {
      const g = this.drag;
      if (!g || e.pointerId !== g.id) return;
      this.drag = undefined;
      host.box.style.display = "none";
      const rotating = host.controls.mouseButtons.LEFT === T.MOUSE.ROTATE;
      host.controls.mouseButtons.LEFT = null as unknown as T.MOUSE;
      if (g.pan) {
        if (!g.moved && g.button === 0) {
          const p = host.rayAt(e.clientX, e.clientY);
          if (p) host.translate(p.sub(host.controls.target));
        }
        return;
      }
      if (rotating || g.button === 1) return;
      if (g.moved) {
        if (g.button === 0 && host.forming()) {
          const from = host.at(g.x, g.y), to = host.at(e.clientX, e.clientY);
          if (from !== undefined && to !== undefined && from !== to) host.form(from, to);
        } else if (g.button === 0 && !host.placing() && !host.commanding())
          host.boxSelect(g.x, g.y, e.clientX, e.clientY, g.shift);
        return;
      }
      const x = e.clientX,
        y = e.clientY,
        at = host.at(x, y);
      if (g.button === 2) {
        if (this.lastClick) {
          const last = this.lastClick;
          this.lastClick = undefined;
          window.clearTimeout(this.clickTimer);
          const previous = host.at(last.x, last.y);
          if (previous !== undefined) host.left(previous, last.x, last.y, false);
        }
        host.right(at, x, y);
        return;
      }
      if (at === undefined) return;
      const click = () => {
        this.lastClick = undefined;
        host.left(at, x, y, g.shift);
      };
      if (host.placing() || host.commanding() || g.shift || !host.playing())
        click();
      else {
        if (this.lastClick) {
          window.clearTimeout(this.clickTimer);
          host.left(
            host.at(this.lastClick.x, this.lastClick.y) ?? at,
            this.lastClick.x,
            this.lastClick.y,
            false,
          );
        }
        this.lastClick = { x, y, time: performance.now() };
        this.clickTimer = window.setTimeout(click, 300);
      }
    });
    canvas.addEventListener("pointercancel", () => this.cancel());
    canvas.addEventListener("lostpointercapture", () => {
      if (this.drag) this.cancel();
    });
    canvas.addEventListener("pointerleave", () => {
      if (host.hovering() && !this.drag) host.hover(undefined);
    });
  }
  /** Drops a gesture in progress, for example when a dialog takes the pointer. */
  cancel() {
    const host = this.host,
      drag = this.drag;
    this.drag = undefined;
    if (drag && host.canvas.hasPointerCapture(drag.id))
      host.canvas.releasePointerCapture(drag.id);
    host.box.style.display = "none";
    this.lastClick = undefined;
    window.clearTimeout(this.clickTimer);
    host.controls.mouseButtons.LEFT = null as unknown as T.MOUSE;
  }
}
