import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False on the server and while this part of the page is hydrating. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
