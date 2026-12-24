// Fixed danger rules. No AI, no network.
const GO_NOW = ['soaking_pads', 'hb_below_7', 'severe_pain', 'cannot_pass_urine'];
const SEE_SOON = ['bleeding_after_menopause', 'bleeding_after_sex', 'possible_cancer'];

// Every danger sign from the buttons, the paper and the voice, confirmed or not.
export function dangerSigns(caseFile) {
  const paper = caseFile.paper || {};
  const found = [].concat(
    (caseFile.danger || {}).signs || [],
    paper.danger_signs || [],
    (caseFile.voice || {}).danger_signs || []
  );
  const hb = paper.hb && paper.hb.value;
  if (typeof hb === 'number' && hb < 7) found.push('hb_below_7');
  return GO_NOW.concat(SEE_SOON).filter(code => found.includes(code));
}

// null, 'go_now' or 'see_doctor_soon': the same words as advice.stop.
export function stopLevel(caseFile) {
  const signs = dangerSigns(caseFile);
  if (signs.some(code => GO_NOW.includes(code))) return 'go_now';
  return signs.length ? 'see_doctor_soon' : null;
}
