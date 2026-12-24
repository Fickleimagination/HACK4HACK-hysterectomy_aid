// Government hospitals in Beed district, for "Government hospitals near me". No AI, no network.
//
// Names and phone numbers: the Beed district government's own list, read on 24 December 2026.
//   English: https://beed.gov.in/en/public-utility-category/hospitals/
//   Marathi: https://beed.gov.in/ > सार्वजनिक सुविधा > रुग्णालये
// Hindi names are our own spelling. Nobody has called these numbers yet.
// Left out: the mental health hospital in Ambajogai, and "Cottage Hospital, Neknoor", because the
// list also has the women's hospital in the same village and we can't tell if they are one place.
// The list does not say which hospitals have a gynaecologist, so the screen never says so either.
//
// km: by road from the main town of each taluka to the hospital's town or village, worked out on
// 24 December 2026 with OpenStreetMap (© OpenStreetMap contributors) and OSRM. Approximate.
const w = (en, hi, mr) => ({ en, hi, mr });

export const LIST_URL = 'https://beed.gov.in/en/public-utility-category/hospitals/';

export const TALUKAS = {
  ambajogai: w('Ambajogai', 'अंबाजोगाई', 'अंबाजोगाई'),
  ashti: w('Ashti', 'आष्टी', 'आष्टी'),
  beed: w('Beed', 'बीड', 'बीड'),
  dharur: w('Dharur', 'धारूर', 'धारूर'),
  georai: w('Georai', 'गेवराई', 'गेवराई'),
  kaij: w('Kaij', 'केज', 'केज'),
  majalgaon: w('Majalgaon', 'माजलगांव', 'माजलगाव'),
  parli: w('Parli', 'परली', 'परळी'),
  patoda: w('Patoda', 'पाटोदा', 'पाटोदा'),
  shirur: w('Shirur Kasar', 'शिरूर कासार', 'शिरूर कासार'),
  wadwani: w('Wadwani', 'वडवणी', 'वडवणी')
};

const rural = (en, hi, mr) => w('Rural Hospital, ' + en, 'ग्रामीण अस्पताल, ' + hi, 'ग्रामीण रुग्णालय, ' + mr);
const sub = (en, hi, mr) => w('Sub District Hospital, ' + en, 'उप-ज़िला अस्पताल, ' + hi, 'उपजिल्हा रुग्णालय, ' + mr);

// larger: a women's hospital, the district hospital or the medical college hospital.
export const HOSPITALS = {
  beed: { name: w('Civil Hospital, Beed', 'ज़िला अस्पताल, बीड', 'जिल्हा रुग्णालय, बीड'), phone: '02442-222618', larger: true },
  georai: { name: sub('Georai', 'गेवराई', 'गेवराई'), phone: '02447-264173' },
  majalgaon: { name: rural('Majalgaon', 'माजलगांव', 'माजलगाव'), phone: '9881139811' },
  dharur: { name: rural('Dharur', 'धारूर', 'धारूर'), phone: '9403959200' },
  kaij: { name: sub('Kaij', 'केज', 'केज'), phone: '8421245566' },
  ambajogai: {
    name: w('Swami Ramanand Teerth Government Hospital, Ambajogai', 'स्वामी रामानंद तीर्थ सरकारी अस्पताल, अंबाजोगाई', 'स्वामी रामानंद तीर्थ शासकीय रुग्णालय, अंबाजोगाई'),
    phone: '02446-247060',
    larger: true
  },
  parli: { name: sub('Parli', 'परली', 'परळी'), phone: '9822652249' },
  ashti: { name: rural('Ashti', 'आष्टी', 'आष्टी'), phone: '9764564608' },
  patoda: { name: rural('Patoda', 'पाटोदा', 'पाटोदा'), phone: '7219011995' },
  neknoor: { name: w('Government Women’s Hospital, Neknoor', 'सरकारी महिला अस्पताल, नेकनूर', 'जिल्हा स्त्री रुग्णालय, नेकनूर'), phone: '02442-250061', larger: true },
  talkhed: { name: rural('Talkhed', 'तालखेड', 'तालखेड'), phone: '8600976237' },
  raimoha: { name: rural('Raimoha', 'रायमोहा', 'रायमोहा'), phone: '9158555545' },
  dhanora: { name: rural('Dhanora', 'धानोरा', 'धानोरा'), phone: '9850631399' },
  nandurghat: { name: rural('Nandurghat', 'नांदूरघाट', 'नांदूरघाट'), phone: '8668373323' },
  chinchwan: { name: rural('Chinchwan', 'चिंचवण', 'चिंचवण'), phone: '9422241543' },
  lokhandi: { name: w('Women’s Hospital, Ambajogai (Lokhandi)', 'महिला अस्पताल, अंबाजोगाई (लोखंडी)', 'महिला रुग्णालय, अंबाजोगाई (लोखंडी)'), phone: '9284263894', larger: true }
};

// One row for each taluka, in the same order as HOSPITALS.
const KM = {
  beed: [0, 31, 68, 57, 59, 95, 92, 84, 44, 26, 60, 28, 106, 51, 39, 86],
  georai: [31, 0, 59, 88, 92, 128, 123, 115, 75, 59, 43, 59, 137, 85, 70, 119],
  majalgaon: [68, 59, 0, 45, 59, 78, 64, 149, 110, 89, 23, 96, 171, 88, 42, 84],
  dharur: [57, 88, 45, 0, 14, 33, 58, 120, 81, 46, 67, 85, 142, 43, 18, 39],
  wadwani: [33, 64, 36, 25, 38, 57, 61, 114, 75, 54, 58, 61, 136, 68, 7, 63],
  kaij: [59, 92, 59, 14, 0, 36, 61, 106, 67, 33, 81, 87, 128, 29, 32, 27],
  ambajogai: [95, 128, 78, 33, 36, 0, 25, 142, 104, 69, 100, 123, 165, 66, 51, 9],
  parli: [92, 123, 64, 58, 61, 25, 0, 167, 128, 94, 87, 120, 189, 90, 67, 34],
  ashti: [84, 115, 149, 120, 106, 142, 167, 0, 39, 73, 144, 60, 22, 83, 120, 133],
  patoda: [44, 75, 110, 81, 67, 104, 128, 39, 0, 35, 104, 25, 61, 52, 81, 94],
  // The map has no exact point for Shirur Kasar town, so the screen shows no km here, only the order.
  shirur: [54, 71, 116, 111, 112, 148, 147, 50, 45, 79, 100, 23, 60, 97, 93, 139]
};
export const NO_KM = ['shirur'];

// The two nearest, and the nearest larger one if it is not already there. Never one she ruled out.
export function nearest(taluka, ruledOut = []) {
  const all = Object.keys(HOSPITALS)
    .map((id, i) => ({ id, km: KM[taluka][i] }))
    .filter(one => !ruledOut.includes(one.id))
    .sort((a, b) => a.km - b.km);
  const picked = all.slice(0, 2);
  const rest = all.slice(2);
  const third = picked.some(one => HOSPITALS[one.id].larger) ? rest[0] : rest.find(one => HOSPITALS[one.id].larger);
  return third ? picked.concat(third) : picked;
}
