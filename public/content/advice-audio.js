// Recordings for the advice and "Send these questions" screens: content/audio/<language>/advice/<id>.mp3.
// Same voice as the danger questions. They are fetched when the screen opens, never saved ahead,
// because one language is about 1.3 MB.
import { AUDIO, LABELS, QUESTIONS as DANGER_QUESTIONS } from './listen.js';
import { FACTS, QUESTIONS, SENTENCES, STEPS, WORDS } from '../advice/sentences.js';

// A short mark of the exact words recorded, made by mark(). If the words on the screen change, the
// mark no longer fits and the phone's own voice reads the screen, so she never hears old words.
// To add a language: record the lines, then add its marks here.
const RECORDED = {
  hi: {
    s_get_checked: 'bxsnk7', s_rule_age: 'ngu3k9', s_rule_age_if: 'mz93zw', s_rule_children: '160l4u6',
    s_rule_discharge: 'be01rz', s_rule_cervicitis: 'd683jr', s_rule_pain: '14e9ja9', s_rule_prolapse: '1gddnkk',
    s_rule_fibroid_small: '1id3pnd', s_rule_fibroid_large: '186bobj', s_rule_fibroid: '1hb4rk9', s_rule_bleeding: '6zubzr',
    s_rule_endometriosis: 'qy8qek', s_rule_cyst: 'ow4u8a', s_reason_missing: 'pbet4c', s_reason_unclear: '1j3avmh',
    s_reason_not_checked: '1j6gi52', s_not_sure: 'g4dsk5', s_ask_doctor: 'cbvvu3', q_why: 'qrthqr',
    q_other_treatment: '1ot4vz4', q_what_test: '1nfvuhk', q_what_size: '1wk0l7a', q_what_degree: 'hxqmw1',
    q_second_opinion: 'zjt0md', p_check: '192y3re', p_second: '1t8sbuo', p_write: '1koklkr',
    p_tell: '1p7dcmu', p_questions: 'j5mpcb', f_reason: '79be2a', f_age: '1bkvwiu',
    f_fit: '1c4aps2', f_treatments_tried: '1xr83e3', f_size: '1vrr1q7', f_degree: '1gu4lal',
    c_white_discharge: 'f7l36z', c_soaking_pads: 'xn01da', c_severe_pain: 'w9jodn', c_cannot_pass_urine: '1t20wpg',
    c_bleeding_after_menopause: 'xg2ty0', c_bleeding_after_sex: '15sjh7y', score_0_4: 'h5oful', score_1_4: '1g83h0c',
    score_2_4: 'u3edb', score_3_4: 'm4utr2', score_4_4: '13we2t5', score_0_5: 'e2vgfw',
    score_1_5: '1ct9u59', score_2_5: '12z9bum', score_3_5: '1bpukgv', score_4_5: '1an82go',
    score_5_5: '5yglsp', score_note: '4xnaal', no_score: 'osk7xg', send_title: 'y2agih',
    send_body: '1jwdya5'
  },
  mr: {
    s_get_checked: '1o4auf8', s_rule_age: 'mbtklv', s_rule_age_if: '1h2oob5', s_rule_discharge: 'pzsg3a',
    s_rule_cervicitis: '9cmjpb', s_rule_pain: '5t91gk', s_rule_prolapse: 'hd75e7', s_rule_fibroid_small: 'h80jjr',
    s_rule_fibroid_large: 'ozwp17', s_rule_fibroid: 'r7b39y', s_rule_bleeding: 'baqidp', s_rule_endometriosis: '2hwoni',
    s_rule_cyst: '1kx2lxw', s_reason_missing: 'cpckwy', s_reason_unclear: '19b62k4', s_reason_not_checked: '41z74o',
    s_not_sure: 'bk0inn', s_ask_doctor: '1wfzwis', q_why: 'zvj11y', q_other_treatment: 'negp0b',
    q_what_test: 'zdxbra', q_what_size: 'jckuk7', q_what_degree: '14hkj1w', q_second_opinion: '91xxn8',
    p_check: '1ux0lhl', p_second: '1ezsun8', p_write: '1vnljsu', p_tell: 'cjcbmh',
    p_questions: '1lgy1fd', f_reason: 'gmpiif', f_age: '1vcu47g', f_fit: 'k0c74u',
    f_treatments_tried: 'cg1rb1', f_size: 'srx2mk', f_degree: '10konji', c_white_discharge: '10gjluc',
    c_soaking_pads: 'rvuc5m', c_severe_pain: '19mujed', c_cannot_pass_urine: 'a70af8', c_bleeding_after_sex: 'vm7vy0',
    score_0_4: '10dflqv', score_1_4: 'hmjppy', score_2_4: 'c72x3p', score_3_4: '1yrw850',
    score_4_4: 'i61vmb', score_0_5: '17drjpy', score_1_5: '1qg3j3r', score_2_5: '1q1od78',
    score_3_5: 'u85pkl', score_4_5: '1wufm', score_5_5: '1l3n0fn', score_note: '13wz0vx',
    no_score: 'qf472c', send_title: '1saotol', send_body: 'stfx5q'
  }
};

export function mark(words) {
  let sum = 5381;
  for (let i = 0; i < words.length; i++) sum = (Math.imul(sum, 33) ^ words.charCodeAt(i)) >>> 0;
  return sum.toString(36);
}

// The words on the screen for one id now, or undefined.
function wordsOf(id, lang) {
  const kind = SENTENCES[id] || QUESTIONS[id] || STEPS[id] || (id.startsWith('f_') && FACTS[id.slice(2)])
    || (id.startsWith('c_') && LABELS[id.slice(2)]);
  if (kind) return kind[lang];
  const count = /^score_(\d)_(\d)$/.exec(id);
  if (count) return WORDS.score[lang].replace('{n}', count[1]).replace('{total}', count[2]);
  return id === 'score_note' || id === 'no_score' ? WORDS[id][lang] : undefined;
}

// All or nothing: the files for these ids in order, or null if even one has no recording.
// more: words for ids that live in another file, such as { send_title: '...' }.
export function adviceClips(ids, lang, more = {}) {
  const paths = ids.map(id => {
    // Listen has no short name for pregnancy, so the danger question itself is read.
    if (id === 'c_possible_pregnancy') {
      return DANGER_QUESTIONS.some(one => one.code === 'possible_pregnancy') && AUDIO[lang].includes('possible_pregnancy')
        ? '/content/audio/' + lang + '/possible_pregnancy.mp3' : null;
    }
    const words = more[id] || wordsOf(id, lang);
    return words && (RECORDED[lang] || {})[id] === mark(words) ? '/content/audio/' + lang + '/advice/' + id + '.mp3' : null;
  });
  return ids.length && paths.every(Boolean) ? paths : null;
}
