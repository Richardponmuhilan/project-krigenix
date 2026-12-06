import type { Run } from '../../data/content';

/** Renders authored text runs, setting the emphasised ones in italic. */
export function Runs({ runs }: { runs: readonly Run[] }) {
  return (
    <>
      {runs.map((run, i) => (run.italic ? <em key={i}>{run.text}</em> : <span key={i}>{run.text}</span>))}
    </>
  );
}
