import type { ClimateClock } from "./def";

export const japanPilotClock = {
  seasonSeconds: 300,
  eventSeconds: 300,
} as const satisfies ClimateClock;
