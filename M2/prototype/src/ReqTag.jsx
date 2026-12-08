import { traceById } from './trace.js';

// Small badge(s) marking which SRS requirement(s) a UI element demonstrates.
// Usage: <ReqTag ids={['R01', 'R02']} />
// Badges are hidden when the "Show requirement tags" toggle is off (body.hide-req-tags).
export default function ReqTag({ ids = [] }) {
  return <span className="req-tags" data-req={ids.join(' ')}>
    {ids.map(id => {
      const row = traceById[id];
      const title = row?.label ? `${id}: ${row.label}` : id;
      return <span key={id} className="req-tag" title={title}>{id}</span>;
    })}
  </span>;
}
