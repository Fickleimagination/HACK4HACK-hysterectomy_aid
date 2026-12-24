import { saveSounds } from './offline.js';
import { QUESTIONS } from '../content/listen.js';
import { button, el, langOf, show, text } from './ui.js';
import { hearButton } from './hear.js';
import { checkDanger } from './urgent.js';

const MILD = ['discharge', 'possible_pregnancy'];

// Seven yes / no / not sure questions. Writes only caseFile.danger.
// A danger sign goes straight to the urgent screen, and done is not called.
export function start(caseFile, done) {
  const lang = langOf(caseFile);
  const answers = [];
  saveSounds(lang);
  ask();

  function ask() {
    const question = QUESTIONS[answers.length];
    const nodes = [
      el('p', (answers.length + 1) + ' / ' + QUESTIONS.length, { className: 'small' }),
      el('div', question.icon, { className: 'icon' }),
      el('h1', question[lang]),
      ...hearButton(question.code, lang),
      button('✅ ' + text('yes', lang), '', () => answer('yes')),
      button('❌ ' + text('no', lang), '', () => answer('no')),
      button('❓ ' + text('not_sure', lang), 'plain', () => answer('not_sure'))
    ];
    if (answers.length) nodes.push(button('← ' + text('back', lang), 'link', goBack));
    show(lang, '', nodes);
  }

  function goBack() {
    answers.pop();
    save();
    ask();
  }

  function answer(value) {
    answers.push(value);
    save();
    checkDanger(caseFile, answers.length < QUESTIONS.length ? ask : done, goBack);
  }

  function save() {
    const danger = { done: answers.length === QUESTIONS.length, signs: [], get_checked: [] };
    answers.forEach((value, i) => {
      const code = QUESTIONS[i].code;
      if (value === 'not_sure') danger.get_checked.push('not_sure:' + code);
      else if (value === 'yes') (MILD.includes(code) ? danger.get_checked : danger.signs).push(code);
    });
    // A sign ends the questions early, and that still counts as a finished check.
    if (danger.signs.length) danger.done = true;
    caseFile.danger = danger;
  }
}
