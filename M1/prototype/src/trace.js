// Requirement → prototype traceability data.
//
// The team fills this in AFTER writing M1/SRS.md by hand. Copy feature names,
// requirement types and short labels from the SRS; do not invent them here.
//
//   feature:   'F1'..'F5'
//   type:      'FR' | 'NFR' | 'C'
//   label:     short name of the requirement, copied from the SRS
//   where:     screen / component in the prototype that demonstrates it
//   demo:      click-steps a grader can follow to see it working
//
// To mark the UI element that demonstrates a requirement, place
// <ReqTag ids={['R01']} /> next to it (see src/ReqTag.jsx).

export const FEATURES = [
  { id: 'F1', name: '' },
  { id: 'F2', name: '' },
  { id: 'F3', name: '' },
  { id: 'F4', name: '' },
  { id: 'F5', name: '' }
];

const emptyRow = id => ({ id, feature: '', type: '', label: '', where: '', demo: '' });

export const TRACE = [
  emptyRow('R01'), emptyRow('R02'), emptyRow('R03'), emptyRow('R04'), emptyRow('R05'),
  emptyRow('R06'), emptyRow('R07'), emptyRow('R08'), emptyRow('R09'), emptyRow('R10'),
  emptyRow('R11'), emptyRow('R12'), emptyRow('R13'), emptyRow('R14'), emptyRow('R15')
];

export const traceById = Object.fromEntries(TRACE.map(r => [r.id, r]));
