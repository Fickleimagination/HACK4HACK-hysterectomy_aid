// FAKE answers for screen work, so tests don't spend AI credit. Used only when the link has
// ?mock=1, ?voice=danger or ?voice=unclear.
const field = (value, status) => ({ value, status: status || 'read', confirmed: false });

export function isFake() {
  const link = new URLSearchParams(location.search);
  return link.get('mock') === '1' || link.has('voice');
}

export function fakeAnswer() {
  const kind = new URLSearchParams(location.search).get('voice');
  if (kind === 'unclear') {
    return {
      age: field(null, 'unclear'),
      reason: field(null, 'unclear'),
      symptoms: field(null, 'missing'),
      treatments_tried: field(null, 'missing'),
      danger_signs: []
    };
  }
  return {
    age: field(34),
    reason: field('white discharge'),
    symptoms: field(kind === 'danger' ? ['white_discharge', 'severe_pain'] : ['white_discharge']),
    treatments_tried: field([{ name: 'tablets', result: 'failed' }]),
    danger_signs: kind === 'danger' ? ['severe_pain'] : []
  };
}
