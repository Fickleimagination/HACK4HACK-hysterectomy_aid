import { LANGS, TEXT } from '../content/listen.js';
import { ICONS, PICTURES } from './pictures.js';

// One look for every screen: a picture on top, then few words and big buttons.
// Only the "go now" screen is red, so it cannot be mistaken for anything else.
const CSS = `
body{background:#0d5257;padding-top:0}
#exit{top:10px;right:10px;min-height:44px;padding:8px 18px;border:0;border-radius:22px;background:#fff;color:#12312f;font:700 17px/1.2 system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3)}
#again{top:10px;left:10px;min-height:44px;padding:6px 14px;border:2px solid rgba(255,255,255,.75);border-radius:22px;background:rgba(10,30,30,.82);color:#fff;font:700 14px/1.2 system-ui,sans-serif}
.listen{position:relative;box-sizing:border-box;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:minmax(120px,1fr);gap:10px;max-width:480px;min-height:100vh;margin:0 auto;padding:0 16px 20px;background:#fff;color:#12312f;font:18px/1.45 system-ui,"Noto Sans Devanagari",sans-serif;text-align:center}
.listen>*{grid-column:1/-1;margin:0;min-width:0}
.listen.bare{grid-template-rows:none;align-content:start;padding-top:80px}
.listen.bare::before{content:"";position:absolute;top:0;left:0;right:0;height:64px;background:#0d5257}
.listen .icon{order:-2;margin:0 -16px 4px;position:relative;overflow:hidden;background:#0d5257;font-size:56px}
.listen .icon img{position:absolute;left:0;bottom:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%}
.listen h1{font-size:25px;line-height:1.32;font-weight:700;margin:2px 0;overflow-wrap:break-word}
.listen .small{font-size:15px;color:#48605e}
.listen .sample{order:-1;margin:-4px -16px 2px;padding:8px 16px;background:#e3f0ee;color:#12312f;font-size:14px;line-height:1.4}
.listen .steps{order:-1;display:flex;gap:5px;align-items:center;font-size:14px;font-weight:700;color:#48605e}
.listen .steps i{flex:1;height:6px;border-radius:3px;background:#d3e2e0}
.listen .steps i.on{background:#0d5257}
.listen button,.listen a.call{display:flex;align-items:center;justify-content:center;gap:10px;box-sizing:border-box;width:100%;min-height:60px;padding:10px 14px;border:2px solid #0d5257;border-radius:16px;font:700 21px/1.25 system-ui,"Noto Sans Devanagari",sans-serif;color:#fff;background:#0d5257;text-decoration:none;cursor:pointer}
.listen button:active,.listen a.call:active{transform:scale(.98)}
.listen button:focus-visible,.listen a.call:focus-visible,#exit:focus-visible,#again:focus-visible{outline:4px solid #f6a821;outline-offset:2px}
.listen button svg,.listen a.call svg{flex:none;width:28px;height:28px}
.listen button.plain,.listen a.call{background:#fff;color:#0d5257}
.listen a.call{min-height:54px;font-size:19px}
.listen button.hear{justify-self:center;width:auto;min-height:48px;padding:6px 20px 6px 14px;border:0;border-radius:24px;background:#ffe3a6;color:#12312f;font-size:17px}
.listen button.link{min-height:44px;padding:6px;border-color:transparent;background:none;color:#0d5257;font-size:17px}
.listen button.half{grid-column:auto;flex-direction:column;gap:4px;min-height:92px;font-size:20px}
.listen button.half svg{width:38px;height:38px}
.listen button.half.first{background:#f6a821;border-color:#f6a821;color:#12312f}
.listen button.half.second{background:#0d5257;color:#fff}
.listen.go_now{background:#b3151b;color:#fff}
.listen.go_now .icon{background:#8a1016}
.listen.go_now h1,.listen.see_doctor_soon h1{font-size:30px}
.listen.go_now .small{color:#fff}
.listen.go_now a.call{background:#fff;color:#b3151b;border-color:#fff;min-height:68px;font-size:26px}
.listen.go_now button.link{color:#fff}
.listen.see_doctor_soon{background:#ffd48a}
.listen.see_doctor_soon .small{color:#12312f}
.listen.see_doctor_soon button.hear{background:#fff}
.listen.go_now button.link,.listen.see_doctor_soon button.link{min-height:56px;padding:8px 14px;border:4px solid #f6a821;border-radius:20px}
.listen.see_doctor_soon button.link{background:#fff}
@media(max-height:600px) and (max-width:799px){.listen{gap:8px;padding-bottom:12px}.listen{grid-template-rows:minmax(100px,1fr)}.listen h1{font-size:22px}.listen button.half{min-height:76px}.listen button.half svg{width:30px;height:30px}.listen button{min-height:52px}}
@media(min-width:800px){
.listen,.listen.bare{max-width:none;grid-template-columns:repeat(2,minmax(0,220px));grid-template-rows:none;justify-content:center;align-content:center;gap:14px;padding:72px 32px 32px calc(50vw + 32px)}
.listen .icon,.listen.bare::before{position:fixed;top:0;bottom:0;left:0;right:50vw;width:auto;height:auto;margin:0}
.listen h1{font-size:30px}
.listen .sample{margin:0;border-radius:10px}
}`;

// English unless she has picked another language.
export function langOf(caseFile) {
  return LANGS.includes(caseFile.lang) ? caseFile.lang : 'en';
}

export function text(id, lang) {
  return TEXT[id][lang];
}

// Makes one element. Words always go in as text, never as HTML. An emoji that names a picture,
// alone in an "icon" or first on a button or link, is replaced by that fixed picture.
export function el(tag, words, props) {
  const node = Object.assign(document.createElement(tag), props);
  if (!words) return node;
  if (node.className === 'icon' && PICTURES[words]) {
    // A laptop gets the large file, "-large". Its path is built here, so sw.js doesn't make a phone save it.
    // If that can't load, use the small one. If that fails too, the words below still say everything.
    const small = PICTURES[words];
    const large = small.replace('.webp', '-large.webp');
    const picture = Object.assign(document.createElement('img'), { alt: '', src: innerWidth < 800 ? small : large });
    picture.onerror = () => { if (picture.src.endsWith(large)) picture.src = small; else picture.remove(); };
    node.append(picture);
    return node;
  }
  const space = words.indexOf(' ');
  const name = words.slice(0, space);
  if ((tag === 'button' || tag === 'a') && ICONS[name]) {
    node.innerHTML = ICONS[name];
    node.append(el('span', words.slice(space + 1)));
    node.dataset.icon = name;
    if (name === '🔊') node.classList.add('hear');
  } else {
    node.textContent = words;
  }
  return node;
}

// "3 / 7" with a bar that fills up.
export function steps(now, total) {
  const node = el('div', '', { className: 'steps' });
  for (let i = 1; i <= total; i++) node.append(el('i', '', { className: i <= now ? 'on' : '' }));
  node.append(el('span', now + ' / ' + total));
  return node;
}

// Yes and No sit side by side, always in the same places and colours.
function pair(screen) {
  const find = names => [...screen.children].find(node => names.includes(node.dataset.icon));
  const yes = find(['✅', '🧍‍♀️']);
  const no = find(['❌', '👥']);
  if (!yes || !no) return;
  yes.classList.add('half', 'first');
  no.classList.add('half', 'second');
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
  // A screen that shows her photo needs the room. Any other gets the general picture.
  if (screen.querySelector('canvas')) screen.classList.add('bare');
  else if (!screen.querySelector('.icon')) screen.prepend(el('div', 'answers', { className: 'icon' }));
  pair(screen);
  (document.getElementById('app') || document.body).replaceChildren(screen);
  window.scrollTo(0, 0);
  return screen;
}
