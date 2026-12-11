export type Quality = "low" | "high";

/** Missing and unrecognized URL values use the normal renderer settings. */
export function qualityFromParam(value: string | null): Quality {
  return value === "low" ? "low" : "high";
}
