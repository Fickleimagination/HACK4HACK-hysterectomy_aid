import { el, langOf, show } from '../voice/ui.js';
import { t } from '../safety/wording.js';

// SAMPLE only: the IDs from samples/case.json. No sentences are written here, and nothing is
// written to the case file. The real advice comes from Guide.
const SAMPLE = {
  sentence_ids: ['s_get_checked', 's_rule_age', 's_rule_discharge', 's_ask_doctor'],
  question_ids: ['q_other_treatment', 'q_what_test', 'q_second_opinion']
};

export function start(caseFile) {
  const lang = langOf(caseFile);
  const list = ids => el('p', ids.join('\n'), { className: 'small', style: 'white-space:pre-line' });
  show(lang, '', [
    el('p', t('sample_label', lang) + ': ' + t('advice_note', lang), { className: 'sample' }),
    el('h1', t('advice_title', lang)),
    el('p', t('sentences', lang)),
    list(SAMPLE.sentence_ids),
    el('p', t('questions', lang)),
    list(SAMPLE.question_ids),
    el('p', t('ask_doctor', lang)),
    el('p', t('open_again', lang), { className: 'small' })
  ]);
}
