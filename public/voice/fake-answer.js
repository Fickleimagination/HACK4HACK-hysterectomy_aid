// FAKE. Stands in for Sarvam and Gemini until /api/voice works, then this file goes.
// Add ?voice=danger or ?voice=unclear to the link to try the other two answers.
const field = (value, status) => ({ value, status: status || 'read', confirmed: false });

export function understand() {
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
