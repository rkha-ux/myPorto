import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { personalProjects, portfolioData, type Project } from '../data/portfolioData';

/** Syncs the open case study with `?project=<slug>` so details are deep-linkable. */
export function useProjectModal() {
  const [params, setParams] = useSearchParams();
  const slug = params.get('project');
  const active = [...portfolioData.projects, ...personalProjects].find((p) => p.slug === slug) ?? null;

  const open = useCallback(
    (p: Project) =>
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('project', p.slug);
        return next;
      }),
    [setParams],
  );

  const close = useCallback(
    () =>
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete('project');
        return next;
      }),
    [setParams],
  );

  return { active, open, close };
}
