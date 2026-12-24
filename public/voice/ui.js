import { LANGS, TEXT } from '../content/listen.js';

const CSS = `
.listen{max-width:480px;margin:0 auto;padding:16px;font:20px/1.5 sans-serif;color:#1a1a1a;text-align:center}
.listen h1{font-size:28px;line-height:1.35;margin:12px 0}
.listen p{margin:12px 0}
.listen .icon{font-size:56px;line-height:1.2}
.listen .small{font-size:16px;color:#555}
.listen .sample{background:#fff3c4;border-radius:8px;padding:8px;font-size:16px}
.listen button,.listen a.call{display:block;box-sizing:border-box;width:100%;min-height:64px;margin:12px 0;padding:12px;border:0;border-radius:12px;font:bold 24px/1.3 sans-serif;color:#fff;background:#24527a;text-decoration:none}
.listen button.plain{background:#fff;color:#24527a;border:2px solid #24527a}
.listen button.hear{min-height:48px;padding:6px;font-size:20px}
.listen button.link{min-height:48px;background:none;color:#24527a;font-size:18px;text-decoration:underline}
.listen.go_now{background:#b3151b;color:#fff}
.listen.go_now .small{color:#fff}
.listen.go_now a.call{background:#fff;color:#b3151b}
.listen.go_now button.link{color:#fff}
.listen.see_doctor_soon{background:#ffe2b8}`;

// English unless she has picked another language.
export function langOf(caseFile) {
  return LANGS.includes(caseFile.lang) ? caseFile.lang : 'en';
}

export function text(id, lang) {
  return TEXT[id][lang];
}

// Makes one element. Words always go in as text, never as HTML.
export function el(tag, words, props) {
  const node = Object.assign(document.createElement(tag), props);
  if (words) node.textContent = words;
  return node;
}

export function button(words, className, onclick) {
  return el('button', words, { type: 'button', className, onclick });
}

// Replaces whatever is in <main id="app"> with one screen, and returns it.
export function show(lang, className, nodes) {
  if (!document.getElementById('listen-css')) {
    document.head.append(el('style', CSS, { id: 'listen-css' }));
  }
  const screen = el('section', '', { className: 'listen ' + className, lang });
  screen.append(...nodes);
  (document.getElementById('app') || document.body).replaceChildren(screen);
  window.scrollTo(0, 0);
  return screen;
}
