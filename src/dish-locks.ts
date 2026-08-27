export const DISH_HANDOVER_MS = 500;

export type DishLockRole = "active" | "previous" | "fading";

export type DishLockState = {
  active: number;
  previous: number;
  fading: number;
  fadeUntil: number;
};

export type DishLockSlot = {
  index: number;
  role: DishLockRole;
  strength: number;
};

export const EMPTY_DISH_LOCKS: DishLockState = {
  active: -1,
  previous: -1,
  fading: -1,
  fadeUntil: 0,
};

/** Keep an active bird, and a second bird when one is available. */
export function fillDishLocks(state: DishLockState, ranked: number[], now: number): DishLockState {
  const next = ranked[0] ?? -1;
  let s = stepDishLocks(state, next, now);
  if (s.previous >= 0 && ranked.length > 0 && !ranked.includes(s.previous) && s.previous !== s.active) {
    const second = ranked.find((i) => i !== s.active) ?? -1;
    s = { ...s, previous: second };
  }
  if (s.previous < 0) {
    const second = ranked.find((i) => i !== s.active) ?? -1;
    if (second >= 0) s = { ...s, previous: second };
  }
  return s;
}

export function stepDishLocks(state: DishLockState, next: number, now: number): DishLockState {
  let { active, previous, fading, fadeUntil } = state;
  if (fading >= 0 && now >= fadeUntil) fading = -1;

  if (next !== active) {
    if (active >= 0) {
      if (previous >= 0 && previous !== next && previous !== active) {
        fading = previous;
        fadeUntil = now + DISH_HANDOVER_MS;
      }
      previous = active;
    }
    active = next;
  }

  if (previous === active) previous = -1;
  if (fading === active || fading === previous) fading = -1;
  return { active, previous, fading, fadeUntil };
}

export function dishLockSlots(state: DishLockState, now: number): DishLockSlot[] {
  const fading = state.fading >= 0 && now < state.fadeUntil ? state.fading : -1;
  const left = fading >= 0 ? (state.fadeUntil - now) / DISH_HANDOVER_MS : 0;
  const slots: DishLockSlot[] = [];
  if (state.active >= 0) slots.push({ index: state.active, role: "active", strength: 1 });
  if (state.previous >= 0) slots.push({ index: state.previous, role: "previous", strength: 0.55 });
  if (fading >= 0) slots.push({ index: fading, role: "fading", strength: 0.35 * left });
  return slots;
}
