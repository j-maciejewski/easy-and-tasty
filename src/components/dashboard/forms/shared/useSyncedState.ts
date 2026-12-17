import { useEffect, useRef, useState } from "react";

// Local editable copy of saved data. It follows the saved version only while
// it has no unsaved edits (it matches the previous or the new saved version),
// so edits made while a save or refetch is in flight are kept.
export function useSyncedState<T>(
  source: T,
  serialize: (value: T) => string = JSON.stringify,
) {
  const [state, setState] = useState(source);
  const previousSource = useRef(source);

  useEffect(() => {
    const previous = serialize(previousSource.current);
    const next = serialize(source);
    previousSource.current = source;

    setState((current) => {
      const local = serialize(current);
      return local === previous || local === next ? source : current;
    });
  }, [source, serialize]);

  return [state, setState, serialize(state) !== serialize(source)] as const;
}
