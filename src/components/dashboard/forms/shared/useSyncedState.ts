import { useState } from "react";

// Local editable copy of saved data. It follows the saved version only while
// it has no unsaved edits, so edits made while a save or refetch is in flight
// are kept. Compares serialized content, not references: callers often derive
// `source` on every render, and syncing on reference would re-render forever
// and starve router transitions.
export function useSyncedState<T>(
  source: T,
  serialize: (value: T) => string = JSON.stringify,
) {
  const [state, setState] = useState(source);
  const sourceKey = serialize(source);
  const [previousKey, setPreviousKey] = useState(sourceKey);

  if (sourceKey !== previousKey) {
    setPreviousKey(sourceKey);
    if (serialize(state) === previousKey) setState(source);
  }

  return [state, setState, serialize(state) !== sourceKey] as const;
}
