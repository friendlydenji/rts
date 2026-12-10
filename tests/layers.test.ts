import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { posix, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Enforces the client layer rules of AGENTS.md ("Client layers") on every file in web/.
// This is a lint-level scan (regexes over imports and identifiers), not a parser: it needs
// no extra dependency, and the self-tests below pin what it does and does not catch.
//
// Rules (a violation is reported as "<file> <rule>"):
//   three-outside-adapter  `three` (or `three/...`) is imported outside web/render/three/.
//   adapter-import         web/render/three/ is imported from outside web/render/three/.
//   core-dom               web/core/ uses a DOM global (window, document, HTMLElement, ...).
//   core-layer-import      web/core/ imports web/ui/ or web/render/ other than web/render/port.
//                          (The port is how core asks for pixels, so core may import it.)
//   port-engine-type       web/render/port.ts names an engine type or a DOM global.
//   sim-runtime-import     web/ imports runtime code from src/sim (types only are allowed).

type Rule =
  | "three-outside-adapter"
  | "adapter-import"
  | "core-dom"
  | "core-layer-import"
  | "port-engine-type"
  | "sim-runtime-import";

/**
 * Files not yet migrated. This list only shrinks: an entry is removed in the task that
 * fixes the file, and an entry that no longer matches a real violation fails the test.
 */
const LEGACY: readonly string[] = [
  "web/actors.ts three-outside-adapter",
  "web/board.ts three-outside-adapter",
  "web/crowd.ts three-outside-adapter",
  "web/gestures.ts three-outside-adapter",
  "web/landscape.ts three-outside-adapter",
  "web/mounts.ts three-outside-adapter",
  "web/pieces.ts three-outside-adapter",
  "web/shapes.ts adapter-import", // T10 removes the legacy geometry bridge.
  "web/units.ts three-outside-adapter",
  "web/vegetation.ts three-outside-adapter",
];

const ADAPTER = "web/render/three/";
const PORT = "web/render/port.ts";

const DOM_GLOBALS = new RegExp(
  "(?<![.\\w$])(?:window|document|navigator|localStorage|sessionStorage|" +
    "requestAnimationFrame|cancelAnimationFrame|alert|HTML\\w*Element|" +
    "(?:Mouse|Pointer|Wheel|Keyboard|Touch)Event|CanvasRenderingContext2D|" +
    "WebGL2?RenderingContext|OffscreenCanvas|ResizeObserver|MutationObserver|" +
    "IntersectionObserver)\\b(?!\\s*:)|(?<![.\\w$])location\\s*\\.",
);

const ENGINE_TYPES = new RegExp(
  "(?<![.\\w$])(?:Object3D|Vector[234]|Quaternion|Matrix[34]|Euler|Box3|" +
    "\\w*Material|Texture|BufferGeometry|BufferAttribute|InstancedMesh|Mesh|" +
    "WebGLRenderer|Raycaster|OrbitControls|PerspectiveCamera|OrthographicCamera)\\b",
);

type Import = { spec: string; typeOnly: boolean };

/** Source with comments removed and string contents emptied, for identifier scans. */
function bare(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(
      /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g,
      '""',
    )
    .replace(/\/\/.*$/gm, "");
}

function isTypeOnly(clause: string): boolean {
  const c = clause.trim();
  if (/^type\s/.test(c)) return true;
  const braces = /^\{([\s\S]*)\}$/.exec(c);
  if (!braces) return false;
  const names = braces[1].split(",").filter((s) => s.trim() !== "");
  return names.length > 0 && names.every((s) => /^\s*type\s/.test(s));
}

function importsOf(source: string): Import[] {
  const found: Import[] = [];
  for (const m of source.matchAll(
    /^[ \t]*(?:import|export)\b([\w\s{},*$]*?)\bfrom\s*["']([^"']+)["']/gm,
  ))
    found.push({ spec: m[2], typeOnly: isTypeOnly(m[1]) });
  for (const m of source.matchAll(/^[ \t]*import\s*["']([^"']+)["']/gm))
    found.push({ spec: m[1], typeOnly: false });
  for (const m of source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g))
    found.push({ spec: m[1], typeOnly: false });
  return found;
}

const isThree = (spec: string) => spec === "three" || spec.startsWith("three/");
const resolve = (file: string, spec: string) =>
  spec.startsWith(".")
    ? posix.normalize(posix.join(posix.dirname(file), spec))
    : undefined;
const under = (path: string, dir: string) =>
  path.startsWith(dir) || path === dir.replace(/\/$/, "");

/** Rules broken by one file. `file` is a repo-relative path with forward slashes. */
function findViolations(file: string, source: string): Rule[] {
  const rules = new Set<Rule>();
  const code = bare(source);
  const inCore = file.startsWith("web/core/");
  for (const { spec, typeOnly } of importsOf(source)) {
    const target = resolve(file, spec);
    if (isThree(spec) && !file.startsWith(ADAPTER))
      rules.add("three-outside-adapter");
    if (target && under(target, ADAPTER) && !file.startsWith(ADAPTER))
      rules.add("adapter-import");
    if (
      inCore &&
      target &&
      (under(target, "web/ui/") ||
        (under(target, "web/render/") && !/^web\/render\/port(\.[jt]s)?$/.test(target)))
    )
      rules.add("core-layer-import");
    if (target && under(target, "src/sim/") && !typeOnly)
      rules.add("sim-runtime-import");
  }
  if (inCore && DOM_GLOBALS.test(code)) rules.add("core-dom");
  if (file === PORT && (ENGINE_TYPES.test(code) || DOM_GLOBALS.test(code)))
    rules.add("port-engine-type");
  return [...rules].sort();
}

function scanWeb(): string[] {
  const root = fileURLToPath(new URL("../web", import.meta.url));
  const found: string[] = [];
  for (const entry of readdirSync(root, { recursive: true }) as string[]) {
    const rel = entry.split(sep).join("/");
    if (!/\.(?:[cm]?[jt]sx?)$/.test(rel) || rel.startsWith("public/")) continue;
    const file = "web/" + rel;
    const source = readFileSync(`${root}/${rel}`, "utf8");
    for (const rule of findViolations(file, source))
      found.push(`${file} ${rule}`);
  }
  return found.sort();
}

test("web/ obeys the client layer rules, apart from files not yet migrated", () => {
  const unexpected = scanWeb().filter((v) => !LEGACY.includes(v));
  assert.deepEqual(
    unexpected,
    [],
    "layer violation: fix the import, do not extend the allowlist",
  );
});

test("every allowlist entry still matches a real violation", () => {
  const found = scanWeb();
  const stale = LEGACY.filter((v) => !found.includes(v));
  assert.deepEqual(stale, [], "stale allowlist entry: remove it from LEGACY");
  assert.equal(new Set(LEGACY).size, LEGACY.length, "duplicate allowlist entry");
});

test("scanner: three is allowed only inside the adapter", () => {
  const three = 'import * as T from "three";';
  assert.deepEqual(findViolations("web/render/three/renderer.ts", three), []);
  assert.deepEqual(findViolations("web/core/scene.ts", three), [
    "three-outside-adapter",
  ]);
  assert.deepEqual(findViolations("web/ui/panels.ts", three), [
    "three-outside-adapter",
  ]);
  for (const spec of [
    'import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";',
    'import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";',
    'import\n  { A,\n    B,\n  } from "three";',
    'import "three";',
    'const t = await import("three");',
  ])
    assert.deepEqual(findViolations("web/ui/x.ts", spec), [
      "three-outside-adapter",
    ]);
  assert.deepEqual(
    findViolations("web/ui/x.ts", 'import x from "three-stdlib"; import y from "./three";'),
    [],
  );
});

test("scanner: the adapter folder is imported only from inside itself", () => {
  const use = 'import { Renderer } from "../render/three/renderer";';
  assert.deepEqual(findViolations("web/ui/main.ts", use), ["adapter-import"]);
  assert.deepEqual(
    findViolations("web/render/three/actors.ts", 'import { S } from "./shapes";'),
    [],
  );
  assert.deepEqual(
    findViolations("web/ui/main.ts", 'import { RenderPort } from "../render/port";'),
    [],
  );
});

test("scanner: core has no DOM and reaches pixels only through the port", () => {
  const dom = (code: string) => findViolations("web/core/x.ts", code);
  assert.deepEqual(dom("const w = window.innerWidth;"), ["core-dom"]);
  assert.deepEqual(dom("const el: HTMLElement = null as never;"), ["core-dom"]);
  assert.deepEqual(dom("document.title = 'x';"), ["core-dom"]);
  assert.deepEqual(dom("requestAnimationFrame(tick);"), ["core-dom"]);
  assert.deepEqual(dom("const q = location.search;"), ["core-dom"]);
  // Comments, strings, properties and keys are not DOM use.
  assert.deepEqual(
    dom(
      [
        "// window and document are not available here",
        "/* HTMLElement */",
        'const label = "window";',
        "const a = view.window + view.document;",
        "const b = { window: 1, location: 2 };",
        "const c = 'http://example.test/document';",
      ].join("\n"),
    ),
    [],
  );
  assert.deepEqual(
    findViolations("web/core/session.ts", 'import type { RenderPort } from "../render/port";'),
    [],
  );
  assert.deepEqual(
    findViolations("web/core/session.ts", 'import { Panels } from "../ui/panels";'),
    ["core-layer-import"],
  );
  assert.deepEqual(
    findViolations("web/core/session.ts", 'import { Recording } from "../render/recording";'),
    ["core-layer-import"],
  );
  assert.deepEqual(
    findViolations("web/core/session.ts", 'import { R } from "../render/three/renderer";'),
    ["adapter-import", "core-layer-import"],
  );
  // The same code outside core may use the DOM.
  assert.deepEqual(findViolations("web/ui/main.ts", "window.alert('x');"), []);
});

test("scanner: port.ts names no engine type and no DOM type", () => {
  const port = (code: string) => findViolations(PORT, code);
  assert.deepEqual(port("export type Vec = { x: number; y: number; z: number };"), []);
  assert.deepEqual(port("export type Pose = { id: string; x: number; z: number };"), []);
  assert.deepEqual(port("export type P = { at: Vector3 };"), ["port-engine-type"]);
  assert.deepEqual(port("export type P = { node: Object3D };"), ["port-engine-type"]);
  assert.deepEqual(port("export type P = { m: MeshStandardMaterial };"), ["port-engine-type"]);
  assert.deepEqual(port("export type P = { el: HTMLCanvasElement };"), ["port-engine-type"]);
  assert.deepEqual(port('import type { Vector3 } from "three";\nexport type P = Vector3;'), [
    "port-engine-type",
    "three-outside-adapter",
  ]);
  assert.deepEqual(findViolations("web/render/recording.ts", "type P = { at: Vector3 };"), []);
});

test("scanner: web/ imports only types from src/sim", () => {
  const sim = (code: string) => findViolations("web/ui/main.ts", code);
  assert.deepEqual(sim('import type { Snapshot } from "../../src/sim";'), []);
  assert.deepEqual(sim('import { type Snapshot, type Action } from "../../src/sim";'), []);
  assert.deepEqual(sim('import { step } from "../../src/sim/tick";'), ["sim-runtime-import"]);
  assert.deepEqual(sim('import { type Snapshot, step } from "../../src/sim/tick";'), [
    "sim-runtime-import",
  ]);
  assert.deepEqual(sim('export * from "../../src/sim/state";'), ["sim-runtime-import"]);
  assert.deepEqual(sim('import { seasonAt } from "../../src/world";'), []);
});
