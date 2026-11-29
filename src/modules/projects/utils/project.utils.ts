type SortableProject = { year: number; title: string; liveUrl?: string };

export function sortProjects<T extends SortableProject>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => {
    const livePriority =
      Number(Boolean(b.liveUrl)) - Number(Boolean(a.liveUrl));
    return livePriority || b.year - a.year || a.title.localeCompare(b.title);
  });
}
