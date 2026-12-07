import { form } from "./orders/expedition";
import { action } from "./orders/index";
import {
  type Action,
  GameState,
  type Guest,
  type Person,
  type Realm,
} from "./state";
import { eliminate, victory } from "./systems/capture";
import { moveWorker } from "./systems/economy";
import { port } from "./systems/territory";
import { expose, handleGuest, reward, visitors } from "./systems/visitors";
import { tick } from "./tick";
import { canSee, view } from "./view";

export class Game extends GameState {
  action(id: string, c: Action, scheduleAdvance?: (seconds: number) => void) {
    return action(this, id, c, scheduleAdvance);
  }
  canSee(p: Realm, at: number) {
    return canSee(this, p, at);
  }
  port(p: Realm) {
    return port(this, p);
  }
  form(p: Realm, c: Action) {
    return form(this, p, c);
  }
  handleGuest(p: Realm, c: Action) {
    return handleGuest(this, p, c);
  }
  expose(p: Realm, g: Guest) {
    return expose(this, p, g);
  }
  reward(p: Realm, s: string) {
    return reward(this, p, s);
  }
  visitors(p: Realm) {
    return visitors(this, p);
  }
  moveWorker(v: Person, to: number) {
    return moveWorker(this, v, to);
  }
  eliminate(p: Realm) {
    return eliminate(this, p);
  }
  victory() {
    return victory(this);
  }
  tick() {
    return tick(this);
  }
  view(id: string, registerPage = 0, selectedTown?: number) {
    return view(this, id, registerPage, selectedTown);
  }
}
export type Snapshot = ReturnType<Game["view"]>;
