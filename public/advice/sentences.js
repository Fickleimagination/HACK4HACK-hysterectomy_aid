// DRAFT wording in English, Hindi and Marathi. No speaker or doctor has checked it.
// Each s_rule_ sentence restates one line of the ICMR PDF; content/icmr.json has the exact quote.
// The server sends only the IDs. Edit the words here only.
const w = (en, hi, mr) => ({ en, hi, mr });

export const SENTENCES = {
  s_get_checked: w(
    'Please get this checked by a doctor:',
    'कृपया डॉक्टर से इसकी जाँच करवाइए:',
    'कृपया डॉक्टरांकडून याची तपासणी करून घ्या:'),
  s_rule_age: w(
    'You are under 40. ICMR says a second opinion from a qualified gynaecologist is a must.',
    'आपकी उम्र 40 से कम है। ICMR के अनुसार, किसी दूसरे योग्य स्त्री रोग विशेषज्ञ की राय लेना ज़रूरी है।',
    'तुमचं वय 40 पेक्षा कमी आहे. ICMR नुसार, दुसऱ्या पात्र स्त्रीरोगतज्ज्ञांचं मत घेणं बंधनकारक आहे.'),
  s_rule_age_if: w(
    'If you are under 40, or have few or no children, ICMR says a second opinion from a qualified gynaecologist is a must.',
    'अगर आपकी उम्र 40 से कम है, या आपके बच्चे कम हैं या नहीं हैं, तो ICMR के अनुसार किसी दूसरे योग्य स्त्री रोग विशेषज्ञ की राय लेना ज़रूरी है।',
    'तुमचं वय 40 पेक्षा कमी असेल, किंवा तुम्हाला मुलं कमी असतील किंवा नसतील, तर ICMR नुसार दुसऱ्या पात्र स्त्रीरोगतज्ज्ञांचं मत घेणं बंधनकारक आहे.'),
  s_rule_children: w(
    'ICMR says this operation should be considered only when you have finished having children.',
    'ICMR के अनुसार, इस ऑपरेशन के बारे में तभी सोचना चाहिए जब आपका परिवार पूरा हो चुका हो, यानी आपको और बच्चे नहीं चाहिए।',
    'ICMR नुसार, तुमचं कुटुंब पूर्ण झालं असेल, म्हणजे तुम्हाला आणखी मुलं नको असतील, तेव्हाच या ऑपरेशनचा विचार करावा.'),
  s_rule_discharge: w(
    'ICMR lists white discharge among the reasons for which the womb should not be removed. Ask the doctor what else was found.',
    'ICMR की सूची में सफेद पानी उन वजहों में है जिनके लिए बच्चेदानी नहीं निकालनी चाहिए। डॉक्टर से पूछिए कि और क्या मिला है।',
    'ICMR च्या यादीत पांढरं पाणी हे अशा कारणांपैकी आहे ज्यासाठी गर्भाशय काढू नये. आणखी काय आढळलं, हे डॉक्टरांना विचारा.'),
  s_rule_cervicitis: w(
    'ICMR lists swelling of the mouth of the womb (cervicitis) among the reasons for which the womb should not be removed. Ask the doctor what else was found.',
    'ICMR की सूची में बच्चेदानी के मुँह की सूजन (cervicitis) उन वजहों में है जिनके लिए बच्चेदानी नहीं निकालनी चाहिए। डॉक्टर से पूछिए कि और क्या मिला है।',
    'ICMR च्या यादीत गर्भाशयाच्या तोंडाची सूज (cervicitis) हे अशा कारणांपैकी आहे ज्यासाठी गर्भाशय काढू नये. आणखी काय आढळलं, हे डॉक्टरांना विचारा.'),
  s_rule_pain: w(
    'ICMR lists belly pain with no clear cause among the reasons for which the womb should not be removed. Ask the doctor what is causing the pain.',
    'ICMR की सूची में बिना साफ़ वजह का पेट दर्द उन वजहों में है जिनके लिए बच्चेदानी नहीं निकालनी चाहिए। डॉक्टर से पूछिए कि दर्द किस वजह से है।',
    'ICMR च्या यादीत स्पष्ट कारण नसलेलं पोटदुखणं हे अशा कारणांपैकी आहे ज्यासाठी गर्भाशय काढू नये. दुखण्याचं कारण काय, हे डॉक्टरांना विचारा.'),
  s_rule_prolapse: w(
    'For a womb that has come down, ICMR lists third or fourth degree as a possible reason for surgery. It says surgery should not be done for a minor degree.',
    'बच्चेदानी नीचे खिसकने पर, ICMR तीसरे या चौथे दर्जे को ऑपरेशन की संभावित वजह मानता है। मामूली दर्जे के लिए ऑपरेशन नहीं करना चाहिए, ऐसा ICMR कहता है।',
    'गर्भाशय खाली सरकलं असेल तर, ICMR तिसरी किंवा चौथी पायरी हे ऑपरेशनचं संभाव्य कारण मानतं. किरकोळ पायरीसाठी ऑपरेशन करू नये, असं ICMR सांगतं.'),
  s_rule_fibroid_small: w(
    'ICMR says the womb should not be removed for a small fibroid under 5 cm, or for a fibroid with no problems when the womb is under 12 weeks’ size. Ask the doctor what else was found.',
    'ICMR के अनुसार, 5 cm से छोटी गांठ (fibroid) के लिए, या बिना तकलीफ़ वाली गांठ के लिए जब बच्चेदानी का आकार 12 हफ़्ते से कम हो, बच्चेदानी नहीं निकालनी चाहिए। डॉक्टर से पूछिए कि और क्या मिला है।',
    'ICMR नुसार, 5 cm पेक्षा लहान गाठीसाठी (fibroid), किंवा त्रास नसलेल्या गाठीसाठी जेव्हा गर्भाशयाचा आकार 12 आठवड्यांपेक्षा कमी असतो, गर्भाशय काढू नये. आणखी काय आढळलं, हे डॉक्टरांना विचारा.'),
  s_rule_fibroid_large: w(
    'ICMR lists a fibroid with the womb at 14 weeks’ size or more as a possible reason for surgery, even with no problems.',
    'ICMR की सूची में, बच्चेदानी का आकार 14 हफ़्ते या ज़्यादा हो तो गांठ (fibroid) ऑपरेशन की एक संभावित वजह है, चाहे तकलीफ़ न हो।',
    'ICMR च्या यादीत, गर्भाशयाचा आकार 14 आठवडे किंवा जास्त असेल तर गाठ (fibroid) हे ऑपरेशनचं एक संभाव्य कारण आहे, त्रास नसला तरीही.'),
  s_rule_fibroid: w(
    'ICMR lists a fibroid that causes problems as a possible reason for surgery, especially if medicines have not worked.',
    'ICMR की सूची में तकलीफ़ देने वाली गांठ (fibroid) ऑपरेशन की एक संभावित वजह है, ख़ासकर जब दवाओं से फ़ायदा न हुआ हो।',
    'ICMR च्या यादीत त्रास देणारी गाठ (fibroid) हे ऑपरेशनचं एक संभाव्य कारण आहे, विशेषतः औषधांनी फायदा झाला नसेल तर.'),
  s_rule_bleeding: w(
    'ICMR lists heavy periods as a possible reason for surgery when medicines have not worked.',
    'ICMR की सूची में माहवारी में ज़्यादा खून आना ऑपरेशन की संभावित वजह तब है, जब दवाओं से फ़ायदा न हुआ हो।',
    'ICMR च्या यादीत पाळीत जास्त रक्त जाणं हे ऑपरेशनचं संभाव्य कारण तेव्हा आहे, जेव्हा औषधांनी फायदा झालेला नाही.'),
  s_rule_endometriosis: w(
    'ICMR lists endometriosis as a possible reason for surgery when medicines have not worked, when it comes back after treatment, or when it blocks the urine tubes and swells the kidney.',
    'ICMR की सूची में endometriosis ऑपरेशन की संभावित वजह तब है, जब दवाओं से फ़ायदा न हुआ हो, इलाज के बाद फिर से हो जाए, या पेशाब की नली रुकने से गुर्दे में सूजन हो।',
    'ICMR च्या यादीत endometriosis हे ऑपरेशनचं संभाव्य कारण तेव्हा आहे, जेव्हा औषधांनी फायदा झालेला नाही, उपचारानंतर पुन्हा झालं, किंवा लघवीची नळी अडून मूत्रपिंडाला सूज आली.'),
  s_rule_cyst: w(
    'ICMR says the womb should not be removed for a simple ovarian cyst of 5 cm or less. For other lumps near the womb, the doctor should explain why surgery is needed for you.',
    'ICMR के अनुसार, अंडाशय की 5 cm या उससे छोटी साधारण गांठ (simple cyst) के लिए बच्चेदानी नहीं निकालनी चाहिए। बच्चेदानी के पास की दूसरी गांठों के लिए, डॉक्टर को बताना चाहिए कि आपके लिए ऑपरेशन क्यों ज़रूरी है।',
    'ICMR नुसार, अंडाशयाच्या 5 cm किंवा त्याहून लहान साध्या गाठीसाठी (simple cyst) गर्भाशय काढू नये. गर्भाशयाजवळच्या इतर गाठींसाठी, तुमच्यासाठी ऑपरेशन का गरजेचं आहे हे डॉक्टरांनी सांगायला हवं.'),
  s_reason_missing: w(
    'No reason for the operation was given. Ask the doctor why it is advised.',
    'ऑपरेशन की कोई वजह नहीं मिली। डॉक्टर से पूछिए कि इसकी सलाह क्यों दी गई है।',
    'ऑपरेशनचं कारण मिळालं नाही. त्याचा सल्ला का दिला आहे, हे डॉक्टरांना विचारा.'),
  s_reason_unclear: w(
    'The reason for the operation is not clear. Ask the doctor why it is advised.',
    'ऑपरेशन की वजह साफ़ नहीं है। डॉक्टर से पूछिए कि इसकी सलाह क्यों दी गई है।',
    'ऑपरेशनचं कारण स्पष्ट नाही. त्याचा सल्ला का दिला आहे, हे डॉक्टरांना विचारा.'),
  s_reason_not_checked: w(
    'The reason for the operation could not be checked just now. You can try again.',
    'ऑपरेशन की वजह अभी जाँची नहीं जा सकी। आप फिर से कोशिश कर सकती हैं।',
    'ऑपरेशनचं कारण आत्ता तपासता आलं नाही. तुम्ही पुन्हा प्रयत्न करू शकता.'),
  s_not_sure: w(
    'This app is not sure how the ICMR rule fits your case. A doctor needs to explain it.',
    'ICMR का नियम आपके मामले में कैसे लागू होता है, यह ऐप पक्का नहीं बता सकता। डॉक्टर को यह समझाना होगा।',
    'ICMR चा नियम तुमच्या बाबतीत कसा लागू होतो, हे ॲप नक्की सांगू शकत नाही. डॉक्टरांनी ते समजावून सांगायला हवं.'),
  s_ask_doctor: w(
    'Ask a doctor these questions.',
    'डॉक्टर से ये सवाल पूछिए।',
    'डॉक्टरांना हे प्रश्न विचारा.')
};

export const QUESTIONS = {
  q_why: w('Why do I need this operation? Please write the reason down.', 'मुझे इस ऑपरेशन की ज़रूरत क्यों है? कृपया वजह लिखकर दीजिए।', 'मला या ऑपरेशनची गरज का आहे? कृपया कारण लिहून द्या.'),
  q_other_treatment: w('What other treatment can I have?', 'इसका और क्या इलाज हो सकता है?', 'यावर दुसरा कोणता उपचार होऊ शकतो?'),
  q_what_test: w('Which test shows that I need this operation?', 'किस जाँच से पता चला कि मुझे इस ऑपरेशन की ज़रूरत है?', 'मला या ऑपरेशनची गरज आहे, हे कोणत्या तपासणीतून कळलं?'),
  q_what_size: w('What is the size, and which test shows it?', 'इसका आकार कितना है, और यह किस जाँच से पता चला?', 'याचा आकार किती आहे, आणि तो कोणत्या तपासणीतून कळला?'),
  q_what_degree: w('What degree is it: first, second, third or fourth?', 'यह कौन से दर्जे का है: पहला, दूसरा, तीसरा या चौथा?', 'हे कोणत्या पायरीचं आहे: पहिली, दुसरी, तिसरी की चौथी?'),
  q_second_opinion: w('Where can I get a second opinion from another gynaecologist?', 'मैं किसी दूसरे स्त्री रोग विशेषज्ञ की राय कहाँ ले सकती हूँ?', 'मी दुसऱ्या स्त्रीरोगतज्ज्ञांचं मत कुठे घेऊ शकते?')
};

// Her next steps. The first one is also the big heading. p_check, p_write and p_tell end with a list.
export const STEPS = {
  p_check: w('Get this checked by a doctor:', 'डॉक्टर से इसकी जाँच करवाइए:', 'डॉक्टरांकडून याची तपासणी करून घ्या:'),
  p_second: w('Get a second opinion from another qualified gynaecologist.', 'किसी दूसरे योग्य स्त्री रोग विशेषज्ञ की राय लीजिए।', 'दुसऱ्या पात्र स्त्रीरोगतज्ज्ञांचं मत घ्या.'),
  p_write: w('Ask the doctor to write this down:', 'डॉक्टर से यह लिखकर देने को कहिए:', 'डॉक्टरांना हे लिहून द्यायला सांगा:'),
  p_tell: w('Tell the doctor about this:', 'डॉक्टर को यह बताइए:', 'डॉक्टरांना हे सांगा:'),
  p_questions: w('Take your papers and ask a doctor your three questions.', 'अपने कागज़ साथ ले जाइए और डॉक्टर से अपने तीन सवाल पूछिए।', 'तुमचे कागद सोबत न्या आणि डॉक्टरांना तुमचे तीन प्रश्न विचारा.')
};

// The points the score counts. content/guideline.json has the guideline line behind each one.
export const FACTS = {
  reason: w('Reason for the operation', 'ऑपरेशन की वजह', 'ऑपरेशनचं कारण'),
  age: w('Your age', 'आपकी उम्र', 'तुमचं वय'),
  fit: w('How this reason fits your problems', 'यह वजह आपकी तकलीफ़ से कैसे जुड़ी है', 'हे कारण तुमच्या त्रासाशी कसं जुळतं'),
  treatments_tried: w('Treatment so far, and if it helped', 'अब तक का इलाज, और फ़ायदा हुआ या नहीं', 'आतापर्यंतचे उपचार, आणि फायदा झाला का'),
  size: w('Size of the lump or womb', 'गांठ या बच्चेदानी का आकार', 'गाठीचा किंवा गर्भाशयाचा आकार'),
  degree: w('How far the womb has come down (degree)', 'बच्चेदानी कितनी नीचे खिसकी है (दर्जा)', 'गर्भाशय किती खाली सरकलं आहे (पायरी)')
};

export const WORDS = {
  next: w('What do I do next?', 'अब मुझे क्या करना है?', 'आता मी काय करू?'),
  // {n} and {total} are filled in by the screen.
  score: w('{n} of {total} points in the government guidelines are clear', 'सरकारी नियमों की {total} में से {n} बातें साफ़ हैं', 'सरकारी नियमांमधल्या {total} पैकी {n} गोष्टी स्पष्ट आहेत'),
  score_note: w(
    'This only counts what is clear. It does not say if you need the operation.',
    'यह सिर्फ़ बताता है कि कितनी बातें साफ़ हैं। यह नहीं बताता कि आपको ऑपरेशन की ज़रूरत है या नहीं।',
    'हे फक्त किती गोष्टी स्पष्ट आहेत ते सांगतं. तुम्हाला ऑपरेशनची गरज आहे की नाही, हे सांगत नाही.'),
  no_score: w(
    'Your points could not be counted just now. You can still take these steps.',
    'आपकी बातें अभी गिनी नहीं जा सकीं। फिर भी आप ये कदम उठा सकती हैं।',
    'तुमच्या गोष्टी आत्ता मोजता आल्या नाहीत. तरीही तुम्ही ही पावलं उचलू शकता.'),
  wait: w('Please wait. Looking at the ICMR rules…', 'रुकिए। ICMR के नियम देख रहे हैं…', 'थांबा. ICMR चे नियम पाहत आहोत…'),
  your_reason: w('Reason you were given', 'आपको बताई गई वजह', 'तुम्हाला सांगितलेलं कारण'),
  show_doctor: w('Show this to my doctor', 'यह डॉक्टर को दिखाएँ', 'हे डॉक्टरांना दाखवा'),
  doctor_title: w('I would like to ask', 'मैं यह पूछना चाहती हूँ', 'मला हे विचारायचं आहे'),
  back: w('Back', 'पीछे', 'मागे'),
  no_internet: w('There is no internet. Try again when it is back.', 'इंटरनेट नहीं है। इंटरनेट आने पर फिर से कोशिश कीजिए।', 'इंटरनेट नाही. इंटरनेट आल्यावर पुन्हा प्रयत्न करा.'),
  retry: w('Try again', 'फिर से कोशिश करें', 'पुन्हा प्रयत्न करा'),
  source: w('Source: ICMR, India’s medical research council, December 2025 (PDF)', 'स्रोत: ICMR, भारतीय आयुर्विज्ञान अनुसंधान परिषद, दिसंबर 2025 (PDF)', 'स्रोत: ICMR, भारतीय आयुर्विज्ञान संशोधन परिषद, डिसेंबर 2025 (PDF)')
};
