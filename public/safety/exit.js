export const EXIT_URL = 'https://www.google.com/search?q=weather';

// One tap: empties the case file and anything kept in memory, blanks the screen, and leaves.
// location.replace keeps this page out of the Back button's reach.
export function leave(caseFile, memory) {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  [caseFile, memory].forEach(box => Object.keys(box).forEach(key => delete box[key]));
  const app = document.getElementById('app');
  if (app) app.replaceChildren();
  location.replace(EXIT_URL);
}
