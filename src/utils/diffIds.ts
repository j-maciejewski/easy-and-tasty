export const diffIds = (current: number[], next: number[]) => {
  const currentSet = new Set(current);
  const nextSet = new Set(next);

  return {
    added: [...nextSet].filter((id) => !currentSet.has(id)),
    removed: [...currentSet].filter((id) => !nextSet.has(id)),
  };
};
