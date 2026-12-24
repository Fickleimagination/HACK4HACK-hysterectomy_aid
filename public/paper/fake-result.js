// FAKE paper results for screen work. Nothing is read from a photo. Every "confirmed" is false.
// Default: the paper part of samples/case.json. ?paper=unclear and ?paper=danger change it.
// ?paper=conflict: page 1 has Hb 9.5 and later pages have Hb 11.
const item = (value, status, unit) => {
  const out = { value, status, confirmed: false };
  if (unit) out.unit = unit;
  return out;
};

export function emptyPaper() {
  const missing = () => item(null, 'missing');
  return {
    age: missing(), reason: missing(), symptoms: missing(), treatments_tried: missing(),
    size_cm: missing(), size_weeks: missing(), hb: missing(), hospital: missing(), danger_signs: []
  };
}

export function fakePaper(page = 0) {
  const kind = new URLSearchParams(location.search).get('paper');
  const paper = {
    age: item(34, 'read', 'years'),
    reason: item('white discharge', 'read'),
    symptoms: item(['white_discharge'], 'read'),
    treatments_tried: item(null, 'missing'),
    size_cm: item(null, 'unclear'),
    size_weeks: item(null, 'missing'),
    hb: item(9.5, 'read', 'g/dL'),
    hospital: item(null, 'missing'),
    danger_signs: []
  };
  if (kind === 'unclear') {
    paper.hb = item(null, 'unclear');
    paper.size_cm = item(4.2, 'read', 'cm');
  }
  if (kind === 'conflict' && page > 0) paper.hb = item(11, 'read', 'g/dL');
  if (kind === 'danger') {
    paper.hb = item(6.5, 'read', 'g/dL');
    paper.danger_signs = ['hb_below_7'];
  }
  return paper;
}
