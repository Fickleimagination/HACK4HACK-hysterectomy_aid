import { LABELS, QUESTIONS as DANGER_QUESTIONS } from '../content/listen.js';
import { adviceClips, OFFLINE_QUESTIONS } from '../content/advice-audio.js';
import { screenClips } from '../content/screen-audio.js';
import { button, el, langOf, show, steps as bar } from '../voice/ui.js';
import { checkDanger } from '../voice/urgent.js';
import { hearButton } from '../safety/speak.js';
import { t } from '../safety/wording.js';
import { NEAR, showHospitals } from './hospitals.js';
import { goodScore, makePlan } from './plan.js';
import { SEND, showSend } from './send.js';
import { FACTS, QUESTIONS, SENTENCES, STEPS, WORDS } from './sentences.js';

const WAIT_MS = 45000;
const RETRY_MS = [1500, 3000, 5000, 8000]; // pauses before each quiet retry
const CHECK_STYLE = 'background:#ffe2b8;border-radius:12px;padding:12px;font-weight:bold';
// The same words as DISCHARGE in api/advice.py.
const DISCHARGE = /discharge|leu[ck]orr?h|\bwd\b|safed\s*pa+ni|pandh\S*\s*pa+ni|(सफ\S*द|श्वेत)\s*(पानी|प्रदर)|(पांढर|पांढऱ)\S*\s*(पाणी|स्राव|पदर|जा)/i;

// The same links that make Read or Listen fake make this fake too: the server then makes no AI call.
function isFake() {
  const link = new URLSearchParams(location.search);
  return link.get('mock') === '1' || link.has('paper') || link.has('voice');
}

// Last screen. Sends the case file, writes caseFile.advice and shows it.
export function start(caseFile, done) {
  const lang = langOf(caseFile);
  let score = null; // kept out of the case file, so the shared format does not change
  // Danger always comes first, and needs no signal.
  checkDanger(caseFile, ask);

  async function ask() {
    const here = show(lang, '', [el('div', '⏳', { className: 'icon' }), el('h1', WORDS.wait[lang])]);
    const giveUp = new AbortController();
    const timer = setTimeout(() => giveUp.abort(), WAIT_MS);
    // If she exits, the call is cancelled and the answer is ignored.
    const watch = setInterval(() => { if (!here.isConnected) giveUp.abort(); }, 250);
    try {
      const { danger, paper, voice } = caseFile;
      const response = await reach('/api/advice?score=1' + (isFake() ? '&mock=1' : ''), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, danger, paper, voice }),
        signal: giveUp.signal
      });
      if (!response.ok) throw new Error('advice ' + response.status);
      const { score: points, ...advice } = await response.json();
      if (!here.isConnected) return;
      if (!whole(advice)) throw new Error('advice not whole');
      caseFile.advice = advice;
      score = goodScore(points, FACTS) ? points : null;
      if (advice.stop) urgent(advice);
      else answer(advice);
    } catch (error) {
      if (here.isConnected) notReached(!navigator.onLine);
    } finally {
      clearTimeout(timer);
      clearInterval(watch);
    }
  }

  // A dropped connection or a server that is restarting: tries again by itself while she sees the
  // waiting screen. A phone that says it is offline gets the no-internet screen at once.
  async function reach(url, options) {
    for (let i = 0; ; i++) {
      const response = await fetch(url, options).catch(error => {
        if (options.signal.aborted || !navigator.onLine || i === RETRY_MS.length) throw error;
      });
      if (response && (![502, 503, 504].includes(response.status) || i === RETRY_MS.length)) return response;
      await new Promise(done => setTimeout(done, RETRY_MS[i]));
    }
  }

  // No answer came. noInternet: the phone itself says it is offline. Nothing here is about her case: these are
  // the three questions the server itself gives when no reason is clear, and they fit every case.
  // What she must get checked still comes first. Her answers stay in memory, so "Try again" works.
  function notReached(noInternet) {
    const advice = { question_ids: OFFLINE_QUESTIONS, get_checked: thingsToCheck() };
    const back = () => (noInternet && navigator.onLine ? ask() : notReached(noInternet));
    const title = noInternet ? WORDS.no_internet[lang] : t('try_again', lang);
    const checks = checkList(advice);
    const lines = [
      ...(checks ? [SENTENCES.s_get_checked[lang] + ' ' + checks] : []),
      SENTENCES.s_ask_doctor[lang]
    ];
    // Read first once it has a recording: content/audio/<language>/advice/no_internet.mp3 and its mark in RECORDED.
    const intro = (noInternet ? adviceClips(['no_internet'], lang) : screenClips(['try_again'], lang)) || [];
    const ids = [...(checks ? ['s_get_checked'] : []), 's_ask_doctor', ...OFFLINE_QUESTIONS];
    const clips = adviceClips(withChecks(advice, ids, 's_get_checked'), lang);
    const here = show(lang, '', [
      el('div', '⚠️', { className: 'icon' }),
      el('h1', title),
      button('🔄 ' + WORDS.retry[lang], '', ask),
      ...(checks ? [el('p', lines[0], { style: CHECK_STYLE })] : []),
      el('p', lines[lines.length - 1], { style: 'font-weight:bold;font-size:22px' }),
      questionList(advice, id => [QUESTIONS[id][lang]]),
      hearButton(lang, [title, ...lines, ...OFFLINE_QUESTIONS.map(id => QUESTIONS[id][lang])].join(' '), clips && intro.concat(clips)),
      button(WORDS.show_doctor[lang], 'plain', () => showDoctor(advice, back)),
      button(NEAR.open[lang], 'plain', () => showHospitals(lang, back))
    ]);
    // The internet is back while she is on this screen: get her advice without a tap.
    addEventListener('online', () => { if (here.isConnected) ask(); }, { once: true });
  }

  // The same rule as the server: discharge anywhere, confirmed or not, always gets checked.
  function thingsToCheck() {
    const checks = [...((caseFile.danger || {}).get_checked || [])];
    const said = JSON.stringify(['paper', 'voice'].map(part => {
      const { reason, symptoms } = caseFile[part] || {};
      return [reason, symptoms];
    }));
    if (DISCHARGE.test(said) && !checks.includes('white_discharge')) checks.push('white_discharge');
    return checks;
  }

  function failed() {
    show(lang, '', [
      el('div', '⚠️', { className: 'icon' }),
      el('h1', t('try_again', lang)),
      hearButton(lang, t('try_again', lang), ['try_again']),
      button(WORDS.retry[lang], '', ask)
    ]);
  }

  // The reason itself was a danger sign. Uses Listen's urgent screen on a copy, so the danger
  // part of the case file is not changed.
  function urgent(advice) {
    const danger = caseFile.danger || {};
    const more = [advice.category].concat(...['paper', 'voice'].map(part =>
      ((caseFile[part] || {}).symptoms || {}).value || []));
    checkDanger({ ...caseFile, danger: { ...danger, signs: (danger.signs || []).concat(more) } }, failed);
  }

  function answer(advice) {
    const checks = checkList(advice);
    const lines = advice.sentence_ids.map(id =>
      SENTENCES[id][lang] + (id === 's_get_checked' ? ' ' + checks : ''));
    const notChecked = advice.sentence_ids.includes('s_reason_not_checked'); // the AI did not answer
    const last = lines.pop(); // always "Ask a doctor these questions"
    const reason = givenReason();
    show(lang, '', [
      ...(isFake() ? [el('p', t('sample_label', lang), { className: 'sample' })] : []),
      ...(reason ? [el('p', WORDS.your_reason[lang] + ': ' + reason)] : []),
      ...lines.map((words, i) => el('p', words, advice.sentence_ids[i] === 's_get_checked'
        ? { style: CHECK_STYLE } : {})),
      el('h1', last),
      questionList(advice, id => [QUESTIONS[id][lang]]),
      ...hear(withChecks(advice, advice.sentence_ids.concat(advice.question_ids), 's_get_checked'),
        lines.concat(last, advice.question_ids.map(id => QUESTIONS[id][lang]))),
      button(WORDS.next[lang], '', () => showPlan(advice)),
      button(WORDS.show_doctor[lang], 'plain', () => showDoctor(advice, answer)),
      ...(notChecked ? [button('🔄 ' + WORDS.retry[lang], 'plain', ask)] : []),
      ...(done ? [button(t('go_on', lang), '', () => done(caseFile))] : []),
      el('a', WORDS.source[lang], { href: advice.source_url, target: '_blank', rel: 'noopener noreferrer', className: 'small' }),
      el('p', t('open_again', lang), { className: 'small' })
    ]);
  }

  // The outcome in big letters, her steps in order, then the score: how much of her case is clear.
  function showPlan(advice) {
    const plan = makePlan(advice, score);
    const words = step => {
      const more = step.id === 'p_check' ? checkList(advice) : (step.facts || []).map(name => FACTS[name][lang]).join(', ');
      return STEPS[step.id][lang] + (more ? ' ' + more : '');
    };
    const count = score ? WORDS.score[lang].replace('{n}', score.clear).replace('{total}', score.total) : WORDS.no_score[lang];
    const [first, ...rest] = plan.steps;
    const later = el('ol', '', { start: 2, style: 'text-align:left;padding-left:32px;font-weight:bold' });
    later.append(...rest.map(step => el('li', words(step), { style: 'margin:10px 0' })));
    const meter = score ? bar(score.clear, score.total) : null;
    if (meter) meter.style.order = 0;
    const facts = el('ul', '', { style: 'text-align:left;list-style:none;padding:0;font-size:16px' });
    if (score) facts.append(...score.checks.map(fact => el('li', (fact.clear ? '✅ ' : '❓ ') + FACTS[fact.id][lang], { style: 'margin:4px 0' })));
    const clips = [].concat(...plan.steps.map(step => [step.id, ...(step.facts || []).map(name => 'f_' + name)])).concat(score ? ['score_' + score.clear + '_' + score.total, 'score_note'] : ['no_score']);
    show(lang, '', [
      ...(isFake() ? [el('p', t('sample_label', lang), { className: 'sample' })] : []),
      el('h1', (rest.length ? '1. ' : '') + words(first)),
      ...(rest.length ? [later] : []),
      ...hear(withChecks(advice, clips, 'p_check'), plan.steps.map(words).concat(score ? [count + '.', WORDS.score_note[lang]] : [count])),
      el('p', count, { style: 'font-weight:bold' }),
      ...(score ? [meter, facts, el('p', WORDS.score_note[lang], { className: 'small' })]
        : [button('🔄 ' + WORDS.retry[lang], 'plain', ask)]),
      button(WORDS.show_doctor[lang], '', () => showDoctor(advice, showPlan)),
      button(NEAR.open[lang], 'plain', () => showHospitals(lang, () => showPlan(advice))),
      button('← ' + WORDS.back[lang], 'plain', () => answer(advice))
    ]);
  }

  // Only her questions, in her language and in English, to hold up to the doctor. It shows no
  // reason and no ICMR rule, so it can't start an argument.
  function showDoctor(advice, back) {
    show(lang, '', [
      el('div', '👩‍⚕️', { className: 'icon' }),
      el('h1', WORDS.doctor_title[lang]),
      ...(lang === 'en' ? [] : [el('p', WORDS.doctor_title.en, { lang: 'en' })]),
      questionList(advice, id => lang === 'en' ? [QUESTIONS[id].en] : [QUESTIONS[id][lang], QUESTIONS[id].en]),
      button(SEND.open[lang], '', () => showSend(advice.question_ids, lang, () => showDoctor(advice, back))),
      button('← ' + WORDS.back[lang], 'plain', () => back(advice))
    ]);
  }

  // words(id) gives one line, or two when English goes under her language.
  function questionList(advice, words) {
    const list = el('ol', '', { style: 'text-align:left;padding-left:32px;font-weight:bold;font-size:20px' });
    list.append(...advice.question_ids.map(id => {
      const [first, english] = words(id);
      const item = el('li', first, { style: 'margin:12px 0' });
      if (english) item.append(el('div', english, { lang: 'en', className: 'small', style: 'font-weight:normal' }));
      return item;
    }));
    return list;
  }

  // Uses the recordings once every line has one, otherwise the phone's own voice. Never half of each.
  function hear(clips, lines) {
    return [hearButton(lang, lines.join(' '), adviceClips(clips, lang))];
  }

  // Puts one short clip for each thing to get checked right after the line that introduces them.
  function withChecks(advice, clips, after) {
    const at = clips.indexOf(after);
    const checks = new Set(advice.get_checked.map(code => 'c_' + checkName(code)));
    return at < 0 ? clips : [...clips.slice(0, at + 1), ...checks, ...clips.slice(at + 1)];
  }

  function checkList(advice) {
    return [...new Set(advice.get_checked.map(checkLabel).filter(Boolean))].join(', ');
  }

  // Only a reason she said yes to.
  function givenReason() {
    const item = ['paper', 'voice'].map(part => (caseFile[part] || {}).reason)
      .find(one => one && one.status === 'read' && one.confirmed);
    if (!item) return '';
    const known = LABELS[String(item.value).toLowerCase().replace(/ /g, '_')];
    return known ? known[lang] : String(item.value);
  }

  // "discharge", "possible_pregnancy" or "not_sure:<code>". Listen has no short name for pregnancy,
  // so its own question is shown.
  function checkLabel(code) {
    const name = checkName(code);
    if (LABELS[name]) return LABELS[name][lang];
    const question = DANGER_QUESTIONS.find(one => one.code === name);
    return question ? question[lang] : '';
  }
}

function checkName(code) {
  return code.replace('not_sure:', '').replace(/^discharge$/, 'white_discharge');
}

// Anything unknown counts as a failure. Nothing is filled in.
function whole(advice) {
  if (!advice || !Array.isArray(advice.get_checked)) return false;
  if (advice.stop) return true;
  return Array.isArray(advice.rule_ids) && Array.isArray(advice.sentence_ids) && Array.isArray(advice.question_ids)
    && advice.sentence_ids[advice.sentence_ids.length - 1] === 's_ask_doctor'
    && advice.sentence_ids.every(id => SENTENCES[id])
    && advice.question_ids.length === 3 && advice.question_ids.every(id => QUESTIONS[id]);
}
