# Sahi Sawaal ("The right questions")

Women sugarcane cutters in Beed struggle to check whether advice to remove their womb follows medical guidelines, which can cost them an operation they may not need, lost wages and debt.

**Try it:** https://sahi-sawaal.onrender.com (English, Hindi or Marathi)

She shows the app her medical paper, or just talks to it. It tells her what her paper says and what India's official medical rule says, then gives her three questions to ask a doctor. **It never tells her whether to have the operation.**

> This is a hackathon prototype. No doctor has reviewed it and no patient has used it. Please test it only with made-up papers and stories.

## Try it yourself

There are two tests: **reading a paper**, and **[speaking to it](#test-2-speak-to-it-please-dont-skip-this-one)**. Please do both. They take a few minutes, in any browser, on a phone or a laptop.

### Test 1: Show it a paper

This is one full made-up case, start to finish. We ran these exact steps on the live app on 25 December 2026. The AI reads the paper fresh each time, so small details may differ.

**The case:** a woman aged 34 has had white discharge for six months. A clinic has told her to have her womb removed.

**Before you start,** save this made-up paper: [open it here](samples/cases/papers/01.jpg) and download it. On a phone, you can instead open it on another screen and photograph it.

<img src="samples/cases/papers/01.jpg" alt="Made-up clinic paper: age 34, white discharge since 6 months, Hb 9.5, advised hysterectomy for white discharge" width="260">

Now open **https://sahi-sawaal.onrender.com**. Tap "Tap to hear" on any page to have it read aloud.

| | The app asks | You tap | You should see |
|---|---|---|---|
| 1 | Language | **English** (or Hindi or Marathi) | "Are you alone right now?" |
| 2 | Are you alone right now? | **Yes, I am alone** | The first of seven danger questions |
| 3 | Danger questions 1 to 5 (heavy bleeding, severe pain and so on) | **No** each time | The next question |
| 4 | Question 6: more white discharge than usual? | **Yes** | Question 7 |
| 5 | Question 7: could you be pregnant? | **No** | "Is anyone forcing you?" |
| 6 | Is anyone forcing you? | **No** | The microphone page |
| 7 | Say your age, reason, problems and treatment | **I do not want to speak** | The photo page |
| 8 | Take a photo of your paper | **Take a photo**, choose the paper, then **Use this photo** | "Reading your paper…", then "Do you have another page?" |
| 9 | Do you have another page? | **No** | What it read, one detail at a time |
| 10 | Is this right? | **Yes** each time | Age 34 years. Reason: white discharge. Problems: white discharge. Hb 9.5 g/dL |

**The answer you should get**

- "Please get this checked by a doctor: white discharge".
- "You are under 40. ICMR says a second opinion from a qualified gynaecologist is a must."
- "ICMR lists white discharge among the reasons for which the womb should not be removed. Ask the doctor what else was found."
- "ICMR says this operation should be considered only when you have finished having children."
- Three questions for the doctor: "What other treatment can I have?", "Which test shows that I need this operation?" and "Where can I get a second opinion from another gynaecologist?"

It does not tell her whether to have the operation.

**Then try the buttons below the answer**

- **What do I do next?** gives her steps, and shows "2 of 4 points in the government guidelines are clear". The paper does not mention any treatment so far, so the app marks that point with a question mark and does not guess.
- **Government hospitals near me**, then **Beed**, shows Civil Hospital Beed, Government Women's Hospital Neknoor (about 25 km) and Rural Hospital Raimoha (about 30 km), with phone numbers. These are real hospitals, so please don't call them as a test.
- **Show this to my doctor** shows only the three questions, ready to show or send.

### Test 2: Speak to it (please don't skip this one)

The app is built for women who would rather talk than read, so this is the part we most want you to try. You don't need a paper. Your voice goes to Sarvam and the text to Google, so please use made-up details only.

1. Open https://sahi-sawaal.onrender.com again, choose a language, and tap **Yes, I am alone**.
2. Tap **No** to all seven danger questions, and **No** to "Is anyone forcing you?"
3. Tap **Speak**. If the browser asks, allow the microphone.
4. Say this, or tell it in your own words. Recording stops by itself after 20 seconds.

   > **English:** I cut sugarcane and I am 38. My periods are very heavy and they come at odd times. The doctor said I have a fibroid, so my womb must come out. I took tablets for two months, but they did not help.

5. Tap **Done**. The app then reads back what it understood, one detail at a time. You should see:

   | Detail | What it should show |
   |---|---|
   | Age | 38 years |
   | Reason for the operation | fibroid |
   | Problems | heavy bleeding, bleeding at odd times |
   | Treatment so far | tablets (did not help) |

6. Tap **Yes** if a detail is right. If one is wrong, tap **No** or **Record again**. If something was unclear, the app asks you to say it again.
7. On the photo page, tap **I have no paper**.

**The answer you should get:** a second opinion is a must because she is under 40, and "ICMR lists a fibroid that causes problems as a possible reason for surgery, especially if medicines have not worked." One of the three doctor questions is "What is the size, and which test shows it?", because she never said the size. **What do I do next?** shows "4 of 5 points in the government guidelines are clear".

This is a different answer from the paper test, because it is a different case. It still does not tell her whether to have the operation.

**What we ran:** a team member tried this story once out loud on the live app on 25 December 2026, and it worked. The details and answer above come from a separate run where we put those details in by hand in place of the speech step. Speech can be heard differently each time, so your result may differ.

### Two quick extras

- **A danger sign:** start again and answer **Yes** to the first danger question. The app stops at once and shows "Go to a hospital now". Please don't tap "Call 112", because it is the real emergency number.
- **No internet:** open the app, choose a language, answer "Are you alone right now?" and wait about 20 seconds. Then turn on airplane mode and reload. Go through the questions, then tap **I do not want to speak** and **I have no paper**. You still get three general questions for a doctor and the hospital list.

## The story

Picture a made-up woman, 34, who cuts sugarcane for half the year. She sees a doctor about white discharge and comes home with a slip that says to remove her womb. She can't read the slip. She doesn't know that there is a national rule about this, or what to ask.

The rule exists. The Indian Council of Medical Research (ICMR) says that for a woman under 40, a second opinion from a qualified gynaecologist is **mandatory**. It also lists white discharge among the reasons for which this operation **should not be done** ([ICMR, December 2025](https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382528_updatedhysterectomyforbenigngynaecologicalconditions.pdf)). But it is one page of medical English, written for doctors.

Sahi Sawaal brings that page to her, in her language and out loud. Her discharge still needs a doctor's attention, so the app says that first.

## Why we chose this problem

**It is happening in Beed, to young women.**

- In a 2019 health department survey, 13,861 of 82,309 women cane cutters in Beed (17%) had had their womb removed. More than 90% of the operations were in private facilities. Heavy or irregular bleeding was the top reason given, followed by abdominal pain, white discharge and fibroids ([BehanBox, 2022](https://behanbox.com/2022/07/19/why-women-sugarcane-cutters-of-maharashtra-seek-needless-hysterectomies/)).
- In 2025, a Beed health official confirmed that 843 cane cutters had had the operation. Of these women, 477 were reported to be aged 30 to 35 ([Free Press Journal, June 2025](https://www.freepressjournal.in/pune/disturbing-findings-in-beed-uteruses-of-843-women-sugarcane-labourers-removed-1523-worked-pregnant-in-fields)).
- Across India, 3.3% of women aged 15 to 49 have had it, in a survey of 724,115 women. Of those operations, 69.6% were in private facilities. It was more common among rural women and women with no schooling ([Kumari and Kundu, 2022, NFHS-5 data](https://pmc.ncbi.nlm.nih.gov/articles/PMC9743745/)).

**Women may not be offered another way.** In rural Gujarat, a researcher interviewed 35 women who had had the operation, at an average age of 36. It had become a normal treatment for gynaecological problems, and the health system offered few less drastic options ([Desai, 2016](https://doi.org/10.1016/j.socscimed.2015.12.046)).

**The right questions matter.** When US experts reviewed 497 of these operations, they judged about 70% to have been recommended inappropriately. The two most common problems were too little testing and not trying other treatments first ([Broder and others, 2000](https://pubmed.ncbi.nlm.nih.gov/10674580/)). That is why our questions include "Which test shows that I need this operation?" and "What other treatment can I have?"

**The rules exist, but they are written for doctors and officials.** In 2023 the Supreme Court told every state to adopt the health ministry's [Guidelines to Prevent Unnecessary Hysterectomies](https://www.fogsi.org/wp-content/uploads/announcements/Guidelines-and-Reportings-of-Hysterectomies.pdf) within three months ([judgment, 5 April 2023](https://medicaldialogues.in/pdf_upload/5925201312243332judgement05-apr-2023-208385.pdf)).

**What these studies don't show:** The Beed numbers count operations, not *unnecessary* operations. The 2019 and 2025 counts were made differently, so they don't show a rise or a fall. They also can't be compared directly with the national figure, because the age groups may differ. The US study is old and from another health system. We found no study showing that an app like ours reduces unnecessary surgery, so we don't claim that it does.

## How we give medical information safely

**AI reads and sorts. Fixed code decides. The words are written in advance.** The AI never writes medical advice.

1. **Danger comes first.** Seven yes/no questions come before anything else, with a picture for each. Five are danger signs, such as soaking a pad every hour, and the other two mean "get this checked". They use fixed rules and no AI.
2. **AI reads her paper twice.** If the two readings of a value disagree, the app says "unclear" and does not guess. She can add up to three pages of one report. If two pages disagree, that value is "unclear" too.
3. **She checks what it read.** The app reads each value back and asks, "Is this right?" A value she hasn't confirmed can't be used to choose an ICMR rule.
4. **Danger is checked again** after her voice answer and after her paper. A danger sign from either one counts even if she hasn't confirmed it, and nothing read later can make her case less urgent.
5. **AI sorts her reason twice** into a known category, such as fibroid or white discharge. Both answers must agree and must quote her own words.
6. **Fixed code finds the matching ICMR rule** and picks sentences we wrote in advance.
7. **It ends with three questions for a doctor.** She can show them on her phone or send them by SMS or WhatsApp. In Beed district, she can also see three government hospitals to call for a second opinion.

If there is a danger sign, the app stops there. It tells her to go to a hospital now or to see a doctor soon, and shows no ICMR rule at all.

**What it will not say:** "You're fine", "You don't need surgery" or "Your doctor is wrong".

**When it isn't sure, it says so.** For example: "This app is not sure how the ICMR rule fits your case. A doctor needs to explain it."

### Where the medical content comes from

| Part of the app | Source |
|---|---|
| Second opinion under 40, and reasons for and against the operation | [ICMR: Hysterectomy for Benign Gynaecological Conditions, December 2025](https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382528_updatedhysterectomyforbenigngynaecologicalconditions.pdf). The exact lines are in [`content/icmr.json`](content/icmr.json) |
| Danger: haemoglobin (Hb) below 7, heavy ongoing bleeding | [ICMR: Heavy Menstrual Bleeding](https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382529_updatedheavymenstrualbleeding.pdf) |
| Danger: a pad soaked every hour for over two hours | [Mayo Clinic](https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829) |
| Danger: severe pain, unable to pass urine | [ICMR: Uterine Fibroids and Polyps](https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382529_updateduterinefibroidsandpolyps.pdf) |
| Bleeding after menopause or after sex, unusual discharge | [WHO: Cervical cancer](https://www.who.int/news-room/fact-sheets/detail/Cervical-Cancer) |
| Any mention of cancer means "see a doctor soon" | Our own safety choice, without a source |

The ICMR pages tell doctors when to refer a patient. "Go to a hospital now" is our own plain wording for the most urgent signs.

### Decisions behind the rules

- **Why these rules, and who checked them:** We used ICMR because it is India's national medical research body, and this page is about exactly this operation. It lists reasons for the operation and reasons against it, so the app can show both. Each rule sentence is stored next to the ICMR line it comes from, in [`content/icmr.json`](content/icmr.json), and we compared those lines with the PDF. A check by a second person and by a doctor is still to be done.
- **When a case falls between two rules:** It says, "This app is not sure how the ICMR rule fits your case. A doctor needs to explain it." For example, a 3.5 cm fibroid with heavy bleeding is on both of ICMR's lists: small fibroids are a reason not to operate, and fibroids that cause problems are a possible reason to operate. Choosing one list would be a medical decision, so the app doesn't choose. She still gets her three questions.
- **Few or no children, or age unknown:** unless she has confirmed that she is under 40, the app says, "If you are under 40, or have few or no children, ICMR says a second opinion from a qualified gynaecologist is a must." ICMR's rule covers women under 40 "and/or" with few children. The app never asks how many children she has, and her age may be missing or misread. Saying "if" gives her the rule without guessing, and she can tell if it applies to her.
- **Childbearing completed:** unless there is a danger sign, every woman hears, "ICMR says this operation should be considered only when you have finished having children." ICMR says this about the operation in general, not about one illness, and the app doesn't know if she wants more children. She does.
- **The score ("3 of 5 points are clear"):** A yes or no would sound like medical advice. The score shows what is still not clear, so she knows what to ask. The points come from the health ministry's guidelines: the reason, whether it fits her problems, treatment so far, her age, and for some conditions the size or degree. The exact lines and pages are in [`content/guideline.json`](content/guideline.json). AI judges some points twice, and fixed code checks both answers and does the counting. It is our own count, not a validated medical score. It must never be used to decide if she needs the operation or how urgent it is, and a full score is not a "go ahead". There is no score if there is a danger sign.
- **Who checked the Hindi and Marathi advice:** Our team has confirmed the Hindi and Marathi wording of the advice and the hospital page, and someone who knows Marathi checked the Marathi. No doctor has read any of it yet.

## Built for her phone and her situation

- **Voice and pictures:** she can answer by talking or with large yes/no buttons. "Tap to hear" reads the screens aloud. The danger questions and most other fixed screens, including the advice and hospital pages, use one recorded voice in all three languages. We chose this voice, Sarvam's Kavitha, on purpose: of the voices we tried, we felt it best matched the natural rise and fall of Indian English and Indian languages. Where there is no recording and the phone has no voice for her language, the button is hidden.
- **Slow internet:** a photo is shrunk to about 80 KB, and a 20-second recording is about 40 KB. We have not tested it on a real 2G connection yet.
- **No signal:** after one visit in which she picks her language and gets past "Are you alone?", the danger questions and their recordings work offline. The last page then shows three general questions for a doctor and the government hospital list. Reading a paper, understanding speech and the ICMR answer need internet.
- **Privacy at home:** it first asks if she is alone, and no sound plays until she taps. "Exit" clears her answers and opens a weather search.
- **A second opinion nearby:** she taps her taluka in Beed and sees three government hospitals with phone numbers, and the road distance where we have it. If one of them told her to have the operation, she can swap it for another. The app tells her to call first and ask which day a gynaecologist is there.
- **Pressure:** if she is alone, it asks, "Is anyone forcing you?" It can show the numbers for women's help (181), emergencies (112) and free legal aid (15100). Her answer is never saved or sent.

## What happens to her data

**Our app** has no accounts and no database, and it doesn't save her photo, voice or answers. If she chooses to send her questions by SMS or WhatsApp, that message stays on both phones, and the app warns her first. If she calls a hospital or helpline, the call shows in her phone's call list, and the app tells her that too. The taluka she picks is never saved or sent.

**The AI companies do receive data:**
- **Google Gemini** gets the photo and the text. We use the free tier, where Google may use what we send to improve its products and [people may read it](https://ai.google.dev/gemini-api/terms).
- **Sarvam** gets the voice recording and may keep it for up to one day, the shortest setting its dashboard offers. It can also get details from her paper or her own answers. When she taps to hear one and we have no recording for it, that detail is sent as text, such as her age or the reason for the operation, so that Sarvam can speak it. Nothing is sent for this unless she taps.

## What is real and what is mocked

| Part | Status |
|---|---|
| Danger questions, urgent screens, privacy and pressure screens | Real, fixed code |
| Reading a photo of a paper | Real AI |
| Understanding speech in English, Hindi and Marathi | Real AI |
| Sorting her reason and matching the ICMR rule | Real AI for sorting, fixed code for the rule |
| Papers and stories used in testing | **Made up** |
| Voices in the 24-case test | **Computer-made** |
| Sample answers, used only for testing screens | **Mocked**, only when `?mock=1` is added to a page's address |
| Finding a nearby government hospital | Real list from the [Beed district government](https://beed.gov.in/en/public-utility-category/hospitals/), fixed code. Beed district only. We have not called the numbers, and the list doesn't say which hospitals have a gynaecologist |

## Test results

We wrote 24 made-up cases and saved the expected answers to GitHub before running them. This is the first run on the live app, and it tests reading and listening, not the final advice:

| Result | Cases |
|---|---|
| Everything right | 16 |
| Said "unclear" where we expected a value | 2 |
| At least one detail wrong | 6 |

All 5 cases with a danger sign reached the right urgent level, one of them on the second try. None of the other 19 raised a false alarm.

**What it got wrong:** it read a Marathi age of ४५ (45) as 46, read an Hb of "95" as 9.5, and took the size of the womb instead of the fibroid. In three voice cases it noted something she hadn't said, and we changed the code after this run to fix that. [Every case and mistake is listed here](samples/cases/RESULTS.md).

**Later run, after fixes:** we fixed the photo reading, then ran the 18 cases that include a paper again. This is not fresh evidence, because we made the fixes after seeing the first results.

| The 18 papers | First run | After the fixes |
|---|---|---|
| Everything right | 13 | 13 |
| "Unclear" | 2 | 3 |
| At least one detail wrong | 3 | 2 |

The three photo mistakes above did not happen in this run, but two new ones appeared. The app gave the right reason with a different Hindi spelling, which our strict check counts as wrong, and it noted "no treatment so far" when the paper didn't say so. For the Hb of "95" it now says "unclear" instead of 9.5. That is safe, but we expected it to flag the number as odd, so we don't count it as right. [Details of the later runs](samples/cases/LATER_RUN.md).

We then fixed the "no treatment" mistake and read five of the papers once more. All five were right in every detail. That is a small check, not a score. Readings can also change from one try to the next: the reason on one Marathi paper was "unclear" in the 18-paper run and right in this check.

The papers were computer-made images, not real handwriting. We also tried six real Marathi recordings from Google FLEURS: four had no real word errors and two had small ones. Those were general sentences, not medical stories.

**Advice step:** We tested this step separately with real Gemini, on made-up cases we wrote ourselves.

| Test | Result |
|---|---|
| Sorting her reason, in English, Hindi and Marathi | 28 of 28 right, and no danger sign missed |
| Points of the score | 28 of 28 right, in 14 cases |

**These results look better than they should.** Earlier runs made mistakes: endometriosis was sorted as "other", and a lump in the womb was marked as not fitting her problems. We improved the AI's instructions using these same cases, so new cases may do worse.

We also ran the fixed advice rules on the 24 cases above. We sorted the reasons by hand for this, so **it tests our rules, not the AI**:

| What the rules were given | Advice as expected |
|---|---|
| The correct details for each case | 22 of 24 |
| What the app really read in the first run | 21 of 24 |

The first try matched 18 of 24. It showed that we said nothing about a second opinion when her age was unclear, so we added that ICMR line and ran the cases again. The numbers stayed the same after the latest change to the rules. This test assumes that she confirms every detail. All 5 danger cases were right both times. In the two that always differ, the app was more careful than we expected: it said "not sure" for a small fibroid with heavy bleeding, and "the reason is not clear" for a paper with two reasons. In the third, it couldn't read the reason clearly. The fixed rules have their own automatic tests, which use no AI.

## Limits

- It can only tell what is written on her paper, not whether the diagnosis is true.
- ICMR's rules don't cover every case, and they are advisory. A doctor may have good reasons that aren't on the paper.
- Real-phone testing is very limited: one team member did a short check in Marathi and found that Marathi was missing on the first page. Both first pages now play recordings in all three languages, but we have not checked them on a phone yet. We tried Hindi and English only in a desktop browser at phone size, with made-up microphone answers. Since then, a team member has tried one spoken story on the live app, and it worked. That is one try, not a test score.
- No cane cutter has tested it. Rural Marathi, background noise and real handwriting need much more testing.
- Two AI readings can make the same mistake, and she may not be able to read the paper herself to catch it.
- It can't protect her from pressure, or make sure that another doctor is nearby.
- She may only find it if a health worker or an NGO shares it with her.

**What comes next:**

1. A gynaecologist checks the rules, the wording and the "not sure" cases.
2. Women who cut cane listen to the advice in Hindi and Marathi, and tell us if it makes sense to them.
3. We test the advice on new cases that we did not use to improve it.
4. We call every hospital on the Beed list, ask which ones have a gynaecologist, and then add more districts.
5. We move to a private, paid AI service before any real patient uses it.

## How to run it

**To try the app, you don't need to install anything.** Open https://sahi-sawaal.onrender.com on a phone or laptop.

To see one part at a time with sample answers, which use no AI:
- [Paper](https://sahi-sawaal.onrender.com/paper/try.html?mock=1)
- [Voice](https://sahi-sawaal.onrender.com/voice/try.html?mock=1)
- [Advice](https://sahi-sawaal.onrender.com/advice/try.html?mock=1)

To see how an answer was reached, step by step, open [the "why this answer" page](https://sahi-sawaal.onrender.com/advice/why.html).

### Run your own copy (for developers)

These steps are only for running the code on your own computer. You need Python 3.

```bash
git clone https://github.com/Fickleimagination/HACK4HACK-hysterectomy_aid.git
cd HACK4HACK-hysterectomy_aid
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
cp .env.example .env.local       # add your two keys to this file
uvicorn run_local:app --reload --env-file .env.local
```

Then open http://localhost:8000 on the same computer. "localhost" means your own computer, so this link works only while the last command is running.

You need a `GEMINI_API_KEY` from Google AI Studio and a `SARVAM_API_KEY` from Sarvam. Never commit `.env.local`. Without keys, the sample-answer pages still work: add `/paper/try.html?mock=1`, `/voice/try.html?mock=1` or `/advice/try.html?mock=1` to the localhost address.

**Check the fixed rules** (no AI and no keys needed; the second line needs Node.js):

```bash
python -m unittest content.test_advice
node --test content/test_plan.mjs
```

## Tech

| Job | What we use |
|---|---|
| Phone app | Plain HTML and JavaScript, with no framework and no build step |
| Server | Python with FastAPI, hosted on Render's free plan. |
| Reading papers, and sorting speech and reasons | Google Gemini (`gemini-3.5-flash-lite`, with `gemini-3.1-flash-lite` as backup) |
| Speech to text | Sarvam `saaras:v4` |
| Spoken voice | Sarvam `bulbul:v3`, Kavitha voice, mostly recorded in advance; the phone's own voice where there is no recording |
| Database | None |

## Team

- **Likhith:** reading papers, privacy and pressure screens, hosting
- **Bhavyaa:** danger check, voice and recordings
- **Manya:** ICMR rules, doctor's questions and advice

We built this with help from Claude Code.

## Credits

- Pictures are based on [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) by Microsoft (MIT License). See [the full credits](public/pictures/CREDITS.md).
- Hospital names and numbers: [Beed district government](https://beed.gov.in/en/public-utility-category/hospitals/), read on 24 December 2026. Road distances are approximate, worked out with OSRM from map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
- Marathi speech test clips: [Google FLEURS](https://huggingface.co/datasets/google/fleurs) (CC BY 4.0).
- Test voices: Piper. See [the test notes](samples/cases/RESULTS.md) for voice and font licences.
