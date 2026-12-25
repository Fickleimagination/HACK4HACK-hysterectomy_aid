// Recordings for the advice, "Send these questions" and hospital screens: content/audio/<language>/advice/<id>.mp3,
// or /hospitals/<id>.mp3 for the hospital lines (n_), taluka names (t_) and hospital names (h_).
// Same voice as the danger questions. They are fetched when the screen opens, because one language is
// about 2 MB. Only the lines for the "no internet" screen are saved ahead (offlineClips).
import { AUDIO, LABELS, QUESTIONS as DANGER_QUESTIONS } from './listen.js';
import { FACTS, QUESTIONS, SENTENCES, STEPS, WORDS } from '../advice/sentences.js';

// A short mark of the exact words recorded, made by mark(). If the words on the screen change, the
// mark no longer fits and the phone's own voice reads the screen, so she never hears old words.
// To add a language: record the lines, then add its marks here.
const RECORDED = {
  en: {
    s_get_checked: 'gnii4d', s_rule_age: '6tef27', s_rule_age_if: '135m5s2', s_rule_children: 'eatal2',
    s_rule_discharge: 'gygz5c', s_rule_cervicitis: 'fcgp40', s_rule_pain: 'jtfzkt', s_rule_prolapse: '1m06223',
    s_rule_fibroid_small: '3nhx5y', s_rule_fibroid_large: '1qm3abb', s_rule_fibroid: 'vwxoly', s_rule_bleeding: '1yye6ca',
    s_rule_endometriosis: '1tvksyw', s_rule_cyst: '8g0f0q', s_reason_missing: '194lux5', s_reason_unclear: '158z4r5',
    s_reason_not_checked: 'w0cc6t', s_not_sure: '1lwvl17', s_ask_doctor: 'shvlr4', q_why: 'f1emj9',
    q_other_treatment: '1435tn3', q_what_test: '1apt5tk', q_what_size: 'awkyt3', q_what_degree: '1jh5qwv',
    q_second_opinion: 'sw9csq', p_check: '1q6l10z', p_second: '2ajwf1', p_write: '7w9v0s',
    p_tell: 's4ibjx', p_questions: 'v5i7tg', f_reason: '1u9de2e', f_age: 'edufdj',
    f_fit: '12al3yu', f_treatments_tried: 'x3shal', f_size: 'x57x26', f_degree: '8bvymv',
    c_white_discharge: 'n70x8m', c_soaking_pads: '15lvflg', c_severe_pain: '2h4s6w', c_cannot_pass_urine: 'jjxl8o',
    c_bleeding_after_menopause: 'q4na9g', c_bleeding_after_sex: '1vhru3p', score_0_4: '1p1zhf8', score_1_4: '1q6u5w5',
    score_2_4: 'uawqeu', score_3_4: 'vfrevr', score_4_4: '1iymd80', score_0_5: '19bl6r9',
    score_1_5: 'h4h1ec', score_2_5: '1bs1oon', score_3_5: 'jkxjbq', score_4_5: '13882k1',
    score_5_5: 'b13x74', score_note: '76b2gq', no_score: 'pkff8w', send_title: '14glxo9',
    send_body: 'm8iaxj', n_pick: '18paojp', n_only: '16fnebe', n_ask_asha: 'ewwihx',
    n_call_first: 'z4p5qi', n_call_list: 'fjrr7x', t_ambajogai: 'bbcfvk', t_ashti: '3en9c2',
    t_beed: 'yjm9z7', t_dharur: '1741p8d', t_georai: '16er66q', t_kaij: 'yjtdyk',
    t_majalgaon: '1r62bop', t_parli: '3ubekj', t_patoda: '1jraz1m', t_shirur: '190it48',
    t_wadwani: 'y05wiu', h_beed: '1qhayf6', h_georai: '1ig05go', h_majalgaon: '11d0b9l',
    h_dharur: 'hdf0d9', h_kaij: 'gm4x7a', h_ambajogai: '1qv5vv0', h_parli: '1euyshl',
    h_ashti: 'urk28y', h_patoda: 'u5zhqi', h_neknoor: '17fnobk', h_talkhed: '1maqapq',
    h_raimoha: '1k6ccgk', h_dhanora: '51fwwq', h_nandurghat: '1isjkql', h_chinchwan: '13a3kmy',
    h_lokhandi: '1b1qqtr', no_internet: 'c2el0p'
  },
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
    send_body: '1jwdya5', n_pick: 'oz5y1i', n_only: '2mrh6h', n_ask_asha: '1vmofj5',
    n_call_first: '1vlw1ur', n_call_list: 'v28d7', t_ambajogai: '1hfmn1i', t_ashti: '12e1bpi',
    t_beed: '388dns', t_dharur: 'zohr3y', t_georai: '8axfdy', t_kaij: '38cgqz',
    t_majalgaon: 'larpvp', t_parli: 'ziypd9', t_patoda: '1bolxh9', t_shirur: 'clequr',
    t_wadwani: 'zv8ew7', h_beed: '5kefs5', h_georai: 'wu95id', h_majalgaon: '6kls5e',
    h_dharur: '5vq8rd', h_kaij: '19idrxk', h_ambajogai: 'sy0qmt', h_parli: 'aa5sxa',
    h_ashti: '7nv21t', h_patoda: '1g81xh6', h_neknoor: 'vcjwzw', h_talkhed: '1hdwqm2',
    h_raimoha: 'doko69', h_dhanora: '1g0nwly', h_nandurghat: 'g6punv', h_chinchwan: '1fr22rt',
    h_lokhandi: '16dd07l', no_internet: '6qkwo7'
  },
  mr: {
    s_get_checked: '1o4auf8', s_rule_age: 'mbtklv', s_rule_age_if: '1h2oob5', s_rule_children: 't1t23q',
    s_rule_discharge: 'pzsg3a', s_rule_cervicitis: '9cmjpb', s_rule_pain: '5t91gk', s_rule_prolapse: 'hd75e7',
    s_rule_fibroid_small: 'h80jjr', s_rule_fibroid_large: 'ozwp17', s_rule_fibroid: 'r7b39y', s_rule_bleeding: 'baqidp',
    s_rule_endometriosis: '2hwoni', s_rule_cyst: '1kx2lxw', s_reason_missing: 'cpckwy', s_reason_unclear: '19b62k4',
    s_reason_not_checked: '41z74o', s_not_sure: 'bk0inn', s_ask_doctor: '1wfzwis', q_why: 'zvj11y',
    q_other_treatment: 'negp0b', q_what_test: 'zdxbra', q_what_size: 'jckuk7', q_what_degree: '14hkj1w',
    q_second_opinion: '91xxn8', p_check: '1ux0lhl', p_second: '1ezsun8', p_write: '1vnljsu',
    p_tell: 'cjcbmh', p_questions: '1lgy1fd', f_reason: 'gmpiif', f_age: '1vcu47g',
    f_fit: 'k0c74u', f_treatments_tried: 'cg1rb1', f_size: 'srx2mk', f_degree: '10konji',
    c_white_discharge: '10gjluc', c_soaking_pads: 'rvuc5m', c_severe_pain: '19mujed', c_cannot_pass_urine: 'a70af8',
    c_bleeding_after_menopause: 'rav05x', c_bleeding_after_sex: 'vm7vy0', score_0_4: '10dflqv', score_1_4: 'hmjppy',
    score_2_4: 'c72x3p', score_3_4: '1yrw850', score_4_4: 'i61vmb', score_0_5: '17drjpy',
    score_1_5: '1qg3j3r', score_2_5: '1q1od78', score_3_5: 'u85pkl', score_4_5: '1wufm',
    score_5_5: '1l3n0fn', score_note: '13wz0vx', no_score: 'qf472c', send_title: '1saotol',
    send_body: 'stfx5q', n_pick: '14fgno4', n_only: '1aa8nz8', n_ask_asha: '15ow4z7',
    n_call_first: '1ma175v', n_call_list: 'yk6g0g', t_ambajogai: '1hfmn1i', t_ashti: '12e1bpi',
    t_beed: '388dns', t_dharur: 'zohr3y', t_georai: '8axfdy', t_kaij: '38cgqz',
    t_majalgaon: 'fpnikn', t_parli: 'ziypcc', t_patoda: '1bolxh9', t_shirur: 'clequr',
    t_wadwani: 'zv8ew7', h_beed: 'yhvxlg', h_georai: '9ifsjd', h_majalgaon: '14i6xcp',
    h_dharur: '4o2rts', h_kaij: 'bwi4vo', h_ambajogai: '26mdg5', h_parli: '11qfdjn',
    h_ashti: '5bkq3c', h_patoda: 'y99lv', h_neknoor: 'ytblx1', h_talkhed: 'a3zcv7',
    h_raimoha: 'qaoo0o', h_dhanora: 'c0jhvz', h_nandurghat: 'nzite', h_chinchwan: '6lodqo',
    h_lokhandi: '1yugkfc', no_internet: '1lj6526'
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
  return ['score_note', 'no_score', 'no_internet'].includes(id) ? WORDS[id][lang] : undefined;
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
    return words && (RECORDED[lang] || {})[id] === mark(words) ? '/content/audio/' + lang + (/^[nth]_/.test(id) ? '/hospitals/' : '/advice/') + id + '.mp3' : null;
  });
  return ids.length && paths.every(Boolean) ? paths : null;
}

// The three questions shown when the server can't be reached: the ones it gives when no reason is clear.
export const OFFLINE_QUESTIONS = ['q_why', 'q_other_treatment', 'q_second_opinion'];

// Recordings that screen may need, about 130 KB a language. Those without a recording are left out.
export function offlineClips(lang) {
  const ids = ['no_internet', 's_ask_doctor', ...OFFLINE_QUESTIONS, 's_get_checked', 'c_white_discharge',
    ...DANGER_QUESTIONS.map(one => 'c_' + one.code)];
  return [...new Set(ids.flatMap(id => adviceClips([id], lang) || []))];
}
