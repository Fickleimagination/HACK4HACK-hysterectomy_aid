import { LABELS } from '../content/listen.js';
import { hearButton } from './hear.js';
import { dangerSigns, stopLevel } from './rules.js';
import { button, el, langOf, show, text } from './ui.js';

// Call this after the danger questions, the voice answer and the paper read-back.
// Danger sign: shows the urgent screen and never calls next. Otherwise: calls next(caseFile).
// onWrongButton is only for the danger questions, where she may have tapped by mistake.
export function checkDanger(caseFile, next, onWrongButton) {
  const level = stopLevel(caseFile);
  if (!level) return next(caseFile);

  const lang = langOf(caseFile);
  const signs = dangerSigns(caseFile);
  const label = code => LABELS[code][lang];
  const sources = signs.map(code => LABELS[code].source).filter(Boolean).join(', ').split(', ');
  const uniqueSources = sources.filter((name, i) => name && sources.indexOf(name) === i);

  const nodes = [
    el('div', level === 'go_now' ? '🏥' : '👩‍⚕️', { className: 'icon' }),
    el('h1', text(level + '_title', lang)),
    el('p', text(level + '_body', lang)),
    ...hearButton(level, lang),
    el('p', text('why', lang) + ': ' + signs.map(label).join(', ')),
    el('p', text('take_papers', lang))
  ];
  if (level === 'go_now') {
    nodes.push(
      el('p', text('call_note', lang), { className: 'small' }),
      el('a', '📞 ' + text('call_112', lang), { className: 'call', href: 'tel:112' })
    );
  }
  if (uniqueSources.length) {
    nodes.push(el('p', text('source', lang) + ': ' + uniqueSources.join(', '), { className: 'small' }));
  }
  if (onWrongButton) nodes.push(button(text('wrong_button', lang), 'link', onWrongButton));
  show(lang, level, nodes);
}
