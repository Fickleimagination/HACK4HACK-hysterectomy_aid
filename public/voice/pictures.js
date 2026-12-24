// The picture for each screen. Screens name a picture by its emoji. Credits: public/pictures/CREDITS.md.
// Write each path whole: sw.js looks for them here and saves the files for airplane mode.
// Pictures and file names stay neutral on purpose: a person glancing at the phone should not learn what it is about.
export const PICTURES = {
  '🌐': '/pictures/language.webp',
  '🔒': '/pictures/private.webp',
  '🤝': '/pictures/time.webp',
  '🩸': '/pictures/q1.webp',
  '⚡': '/pictures/q2.webp',
  '🚫🚽': '/pictures/q3.webp',
  '📅🩸': '/pictures/q4.webp',
  '👫🩸': '/pictures/q5.webp',
  '💧': '/pictures/q6.webp',
  '🤰': '/pictures/q7.webp',
  '🏥': '/pictures/hospital.webp',
  '👩‍⚕️': '/pictures/doctor.webp',
  '🧑‍⚕️': '/pictures/helper.webp',
  '🎤': '/pictures/speak.webp',
  '👂': '/pictures/listen.webp',
  '⏳': '/pictures/wait.webp',
  '📷': '/pictures/photo.webp',
  '⚠️': '/pictures/again.webp',
  // For screens that name no picture: her answers, read back to check.
  answers: '/pictures/answers.webp'
};

const icon = art => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;

export const ICONS = {
  '✅': icon('<path d="M4 13l5.500 5.500L20 6.500"/>'),
  '❌': icon('<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>'),
  '❓': icon('<path d="M7.500 8.500a4.500 4.500 0 1 1 6.500 4c-1.500 .8 -2 1.500 -2 3M12 20v.1"/>'),
  '🔊': icon('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.200a8 8 0 0 1 0 11.600"/>'),
  '🎤': icon('<path d="M12 3.500a3 3 0 0 1 3 3v5a3 3 0 0 1 -6 0v-5a3 3 0 0 1 3 -3ZM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'),
  '⏹': icon('<path d="M4 13l5.500 5.500L20 6.500"/>'),
  '📷': icon('<path d="M4 7.500h4l1.500 -2.500h5L16 7.500h4a1 1 0 0 1 1 1V18a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1V8.500a1 1 0 0 1 1 -1ZM12 9.800a3.200 3.200 0 1 1 0 6.400a3.200 3.200 0 0 1 0 -6.400"/>'),
  '🔄': icon('<path d="M20 12a8 8 0 1 1 -2.500 -5.800M20 3.500v4.500h-4.500"/>'),
  '📞': icon('<path d="M6 3.500h3l1.500 4.500 -2 1.500a11 11 0 0 0 6 6l1.500 -2 4.500 1.500v3a2 2 0 0 1 -2 2A15 15 0 0 1 4 5.500a2 2 0 0 1 2 -2Z"/>'),
  '←': icon('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  '🧍‍♀️': icon('<path d="M12 4.500a3.500 3.500 0 1 1 0 7a3.500 3.500 0 0 1 0 -7M5 20.500a7 7 0 0 1 14 0"/>'),
  '👥': icon('<path d="M8.500 5.500a3 3 0 1 1 0 6a3 3 0 0 1 0 -6M2.500 19.500a6 6 0 0 1 12 0M15.500 5.700a3 3 0 0 1 0 5.700M17.500 14.200a6 6 0 0 1 4 5.300"/>')
};
