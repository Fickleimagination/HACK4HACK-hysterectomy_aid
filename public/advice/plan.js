// Her next steps, from fixed rules. No AI, no network, nothing written to the case file.
// The score comes from the server (score_case in api/advice.py). It only decides which unclear
// points she is told to ask about. It NEVER decides how urgent the case is, and a full score
// still leads to questions, never to surgery.

const FROM_DOCTOR = ['reason', 'fit', 'size', 'degree']; // the doctor can write these down

// Returns null when there is a danger sign: then only the urgent screen is shown.
// Otherwise { steps, outcome }. score may be null, when the AI did not answer twice.
export function makePlan(advice, score) {
  if (advice.stop) return null;
  const unclear = score ? score.checks.filter(check => !check.clear).map(check => check.id) : [];
  // With no clear reason, "how does the reason fit" can't be asked yet.
  const write = unclear.filter(id => FROM_DOCTOR.includes(id) && !(id === 'fit' && unclear.includes('reason')));
  const tell = unclear.filter(id => !FROM_DOCTOR.includes(id));

  // Most important first. The first step is also the outcome shown in big letters.
  const steps = [];
  if (advice.get_checked.length) steps.push({ id: 'p_check' });
  if (advice.rule_ids.includes('SECOND_OPINION_UNDER_40') || advice.rule_ids.includes('ICMR_REASON_NOT_TO')) steps.push({ id: 'p_second' });
  if (write.length) steps.push({ id: 'p_write', facts: write });
  if (tell.length) steps.push({ id: 'p_tell', facts: tell });
  steps.push({ id: 'p_questions' });
  return { steps, outcome: steps[0].id };
}

// Anything odd in the score counts as no score. A wrong number is never shown.
export function goodScore(score, known) {
  return !!score && Array.isArray(score.checks) && score.checks.length > 0
    && score.checks.every(check => check && known[check.id] && typeof check.clear === 'boolean')
    && score.total === score.checks.length && score.clear === score.checks.filter(check => check.clear).length;
}
