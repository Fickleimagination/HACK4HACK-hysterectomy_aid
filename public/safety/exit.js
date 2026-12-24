export const EXIT_URL = 'https://www.google.com/search?q=weather';

// Empties the case file and anything kept in memory, stops any sound, and blanks the screen.
// Exit and Start again both begin here.
export function clear(caseFile, memory) {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  [caseFile, memory].forEach(box => Object.keys(box).forEach(key => delete box[key]));
  const app = document.getElementById('app');
  if (app) app.replaceChildren();
}

// One tap: clears everything and leaves. location.replace keeps this page out of the Back button's reach.
export function leave(caseFile, memory) {
  clear(caseFile, memory);
  location.replace(EXIT_URL);
}

// One tap: clears everything exactly like leave, then starts the app from the first screen.
export function restart(caseFile, memory) {
  clear(caseFile, memory);
  location.reload();
}
