/** Factory state for the holding-column Reset: one tap puts every layer back as the app starts. */

/** Sgr A* lens scale the app starts with (and frames the galaxy at). */
export const FACTORY_SGR_SCALE = 1;

export type FactoryState<Id extends string, Look> = {
  looks: Record<Id, Look>;
  visible: Record<Id, boolean>;
  sgrScale: number;
};

/**
 * Every layer gets a fresh factory look and is turned back on (the app starts with all
 * layers visible; visibility is not stored), and the Sgr A* scale returns to 1.
 */
export function factoryState<Id extends string, Look>(order: readonly Id[], look: (id: Id) => Look): FactoryState<Id, Look> {
  const looks = {} as Record<Id, Look>;
  const visible = {} as Record<Id, boolean>;
  for (const id of order) {
    looks[id] = look(id);
    visible[id] = true;
  }
  return { looks, visible, sgrScale: FACTORY_SGR_SCALE };
}
