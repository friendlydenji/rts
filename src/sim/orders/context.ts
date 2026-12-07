import { type Action, GameState, type Realm } from "../state";

export interface OrderContext {
  game: GameState;
  p: Realm;
  realm: Realm;
  id: string;
  c: Action;
  at: () => number;
  scheduleAdvance?: (seconds: number) => void;
}
export type OrderResult =
  | void
  | { select: string }
  | { selectMany: string[] }
  | { placed: boolean }
  | { town: number }
  | { notice: string; replacements: Record<string, string> }
  | Record<string, never>;
export type OrderHandler = (context: OrderContext) => OrderResult;
