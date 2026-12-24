// Fixed code, no AI: joins what up to three pages said into one "paper" part, and fills gaps after a
// retake. The case file format does not change. Page results live only in the in-memory object that
// Exit and Start again already clear, and the photos are never kept.
export const FIELDS = ['age', 'reason', 'symptoms', 'treatments_tried', 'size_cm', 'size_weeks', 'hb'];
const NUMBERS = ['age', 'size_cm', 'size_weeks', 'hb'];

const found = field => field.status === 'read' || field.status === 'odd';
const key = words => String(words).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');
const make = (value, status, unit) => {
  const out = { value, status, confirmed: false };
  if (unit) out.unit = unit;
  return out;
};
// An unclear page next to a page that has a value is a conflict, so a retake cannot settle it.
// If no page had a value, it was only unclear, and a retake can still fill it.
const unclear = fields => ({ field: make(null, 'unclear'), conflict: fields.some(field => field.status === 'read' || field.status === 'odd') });

// Same words once capitals, spaces and punctuation are ignored. If one contains the other, the shorter wins.
function sameReason(a, b) {
  const ka = key(a.value), kb = key(b.value);
  if (!ka || !kb) return null;
  if (ka === kb || kb.includes(ka)) return a;
  if (ka.includes(kb)) return b;
  return null;
}

const sameNumber = (a, b) => Math.round(a.value * 100) === Math.round(b.value * 100) ? a : null;

// One value from every page. Any unclear page: unclear. Only one page has it: use it.
// Pages agree: keep it. Pages differ: unclear, and the field is a conflict.
function pick(fields, same) {
  if (fields.some(field => field.status === 'unclear')) return unclear(fields);
  const have = fields.filter(found);
  if (!have.length) return { field: make(null, 'missing'), conflict: false };
  let kept = have[0];
  for (const next of have.slice(1)) {
    kept = same(kept, next);
    if (!kept) return { field: make(null, 'unclear'), conflict: true };
  }
  return { field: make(kept.value, kept.status, kept.unit), conflict: false };
}

// Lists are joined without repeats. "None" on one page and something on another is unclear.
// The same name with different results is unclear.
function join(fields, nameOf, itemOf) {
  if (fields.some(field => field.status === 'unclear')) return unclear(fields);
  const have = fields.filter(field => field.status === 'read');
  if (!have.length) return { field: make(null, 'missing'), conflict: false };
  const empty = have.filter(field => !field.value.length).length;
  if (empty && empty < have.length) return { field: make(null, 'unclear'), conflict: true };
  const kept = new Map();
  for (const field of have) {
    for (const entry of field.value) {
      const item = itemOf(entry);
      const old = kept.get(nameOf(entry));
      if (old && JSON.stringify(old) !== JSON.stringify(item)) return { field: make(null, 'unclear'), conflict: true };
      kept.set(nameOf(entry), item);
    }
  }
  return { field: make([...kept.values()], 'read'), conflict: false };
}

// pages: the paper part from each page read. Returns { paper, conflicts }. Every confirmed is false.
export function combine(pages) {
  const paper = {};
  const conflicts = [];
  const set = (name, result) => {
    paper[name] = result.field;
    if (result.conflict) conflicts.push(name);
  };
  const of = name => pages.map(page => page[name]);
  NUMBERS.forEach(name => set(name, pick(of(name), sameNumber)));
  set('reason', pick(of('reason'), sameReason));
  set('symptoms', join(of('symptoms'), code => code, code => code));
  set('treatments_tried', join(of('treatments_tried'), item => key(item.name),
    item => ({ name: item.name, result: item.result })));
  paper.hospital = pages.map(page => page.hospital).find(found) || make(null, 'missing');
  paper.hospital = { ...paper.hospital, confirmed: false };
  paper.danger_signs = [...new Set(pages.flatMap(page => page.danger_signs))];
  return { paper, conflicts };
}

// A retake fills only values that are unclear, odd or missing. It never changes a confirmed value,
// never removes a danger sign, and never settles a value two pages disagreed on.
export function fillGaps(paper, fresh, conflicts) {
  const out = { ...paper };
  FIELDS.forEach(name => {
    const old = paper[name];
    if (old.confirmed || conflicts.includes(name)) return;
    if (!['unclear', 'odd', 'missing'].includes(old.status) || !found(fresh[name])) return;
    out[name] = { ...fresh[name], confirmed: false };
  });
  out.danger_signs = [...new Set(paper.danger_signs.concat(fresh.danger_signs))];
  return out;
}
