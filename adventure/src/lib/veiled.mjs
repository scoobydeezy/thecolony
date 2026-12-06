// Generic Veiled Source physics, derived from Class (C) and Source Level.
// Canon: The Veiled — "Class I–V" and "Source Level and Source DC".
// Values here are never typed into prose; prose uses :stat{#source.x key=...}.
import { levelDC } from './pf2e.mjs';
import { h } from './hast.mjs';

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];

export function veiledDerived({ class: C, sourceLevel: L }) {
  const sourceDC = levelDC(L) + C;
  const backlashDamage = `${C}d${2 * C + 2} mental`;
  return {
    classLabel: `Class ${ROMAN[C]}`,
    sourceLevel: L,
    sourceDC,
    backlashDamage,
    backlash: `DC ${sourceDC} basic Will, ${backlashDamage}`,
    stabilityThreshold: 16 - 2 * C,
    wardHP: 10 * (L + C),
    activeBulkMinimum: `${10 * C} Bulk`,
    ruptureRadius: `${10 * C} feet`,
  };
}

const KEYS = {
  class: 'classLabel',
  'source-level': 'sourceLevel',
  'source-dc': 'sourceDC',
  backlash: 'backlash',
  'backlash-damage': 'backlashDamage',
  'stability-threshold': 'stabilityThreshold',
  'ward-hp': 'wardHP',
  'active-bulk-minimum': 'activeBulkMinimum',
  'rupture-radius': 'ruptureRadius',
};

export const STAT_KEYS = Object.keys(KEYS);

export function statText(sourceData, key) {
  const field = KEYS[key];
  if (!field) throw new Error(`Unknown Veiled stat key "${key}" (expected one of ${STAT_KEYS.join(', ')})`);
  return String(veiledDerived(sourceData)[field]);
}

// A Source's statistics table: on its own page (under "Source Statistics") and wherever it is embedded
// (::embed, as a creature brings its stat block). Bodies don't repeat it; prose cites single values with :stat.
// Ward AC is the Source DC (Rules: Sources).
const TABLE = [
  ['Class', 'classLabel'],
  ['Source Level', 'sourceLevel'],
  ['Source DC / Ward AC', 'sourceDC'],
  ['Ward HP', 'wardHP'],
  ['Mnemonic Backlash', 'backlash'],
  ['Active Bulk minimum', 'activeBulkMinimum'],
  ['Stability Threshold', 'stabilityThreshold'],
  ['Rupture radius', 'ruptureRadius'],
];

export function sourceStatsHast(sourceData) {
  const d = veiledDerived(sourceData);
  return h('div', { className: ['rp-table-wrap', 'rp-source-stats'] }, [
    h('table', {}, [h('tbody', {}, TABLE.map(([label, field]) => h('tr', {}, [h('th', {}, label), h('td', {}, String(d[field]))])))]),
    h('p', { className: ['rp-muted'] }, 'Derived from Class and Source Level using the Veiled Class formulas.'),
  ]);
}
