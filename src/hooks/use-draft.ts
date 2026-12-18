import { useState } from "react";

/**
 * A local copy of a value for a field that is still being typed. It follows the
 * committed value whenever that changes, without an effect.
 */
export function useDraft<T>(committed: T) {
  const [state, setState] = useState({ source: committed, value: committed });
  if (!Object.is(state.source, committed)) {
    setState({ source: committed, value: committed });
  }
  const setDraft = (value: T) => setState({ source: committed, value });
  return [state.value, setDraft] as const;
}
