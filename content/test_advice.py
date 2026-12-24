"""Checks the fixed rules. No AI call: made-up sorts stand in for what Gemini would return."""
import asyncio
import json
import re
import unittest
from pathlib import Path
from unittest.mock import patch

from api.advice import (DANGER_REASONS, GUIDELINE, PHRASES, combine, decide, reason_texts, sample_sorts, score_case,
                        to_judge, work_out)


def ok(value):
    return {"value": value, "status": "read", "confirmed": True}


def sort(paper=(), voice=()):
    return {"paper": list(paper), "voice": list(voice)}


def answer(case, *sorts):
    texts = reason_texts(case)
    return decide(case, texts, *combine(list(sorts), texts), sorts)


def run(category=None, words="reason", get_checked=(), signs=(), voice=None, voice_category=None, kind="medicine", **paper):
    case = {"danger": {"signs": list(signs), "get_checked": list(get_checked)},
            "paper": {name: ok(value) for name, value in paper.items()}, "voice": voice or {}}
    if category:
        case["paper"]["reason"] = ok(words)
    one = sort([(name, words) for name in (category or "").split()],
               [(voice_category, reason_texts(case)["voice"])] if voice_category else [])
    one["treatments"] = [{"name": item["name"], "kind": kind} for item in paper.get("treatments_tried") or []]
    return answer(case, one, one)


class Rules(unittest.TestCase):
    def rule(self, wanted, *args, **more):
        self.assertEqual(run(*args, **more)["rule_ids"][-1], "ICMR_" + wanted, (args, more))

    def test_sample_case(self):
        case = json.loads(Path("samples/case.json").read_text("utf-8"))
        one = sort([("white_discharge", "white discharge")])
        got = answer(case, one, one)
        # The shared sample is older than the "finished having children" line, and changes only if all three agree.
        self.assertEqual({**got, "sentence_ids": [name for name in got["sentence_ids"] if name != "s_rule_children"]}, case["advice"])

    def test_not_to(self):
        for name in ("white_discharge", "cervicitis", "pain", "prolapse_minor"):
            self.rule("REASON_NOT_TO", name)

    def test_fibroid(self):
        bleeding, failed = ["heavy_bleeding"], [{"name": "x", "result": "failed"}]
        self.rule("REASON_NOT_TO", "fibroid", size_cm=4.9)
        self.rule("NOT_SURE", "fibroid", size_cm=5)
        self.rule("NOT_SURE", "fibroid", size_cm=4, symptoms=bleeding)
        self.rule("NOT_SURE", "fibroid", size_cm=4, treatments_tried=failed)
        self.rule("REASON_LISTED", "fibroid", size_cm=6, symptoms=bleeding)
        self.rule("REASON_LISTED", "fibroid", symptoms=bleeding, treatments_tried=failed)
        self.rule("REASON_NOT_TO", "fibroid", size_weeks=11, symptoms=[])
        self.rule("NOT_SURE", "fibroid", size_weeks=11)
        for weeks in (12, 13, 13.9):
            self.rule("NOT_SURE", "fibroid", size_weeks=weeks, symptoms=[])
        self.rule("REASON_LISTED", "fibroid", size_weeks=14, symptoms=[])
        self.rule("NOT_SURE", "fibroid", size_weeks=14, size_cm=4)
        self.rule("NOT_SURE", "fibroid")

    def test_others(self):
        failed = [{"name": "x", "result": "failed"}]
        for name in ("heavy_bleeding", "endometriosis"):
            self.rule("REASON_LISTED", name, treatments_tried=failed)
            self.rule("NOT_SURE", name, treatments_tried=[])
            self.rule("NOT_SURE", name)
        self.rule("REASON_LISTED", "prolapse_severe")
        self.rule("NOT_SURE", "prolapse")
        self.rule("REASON_NOT_TO", "simple_ovarian_cyst", size_cm=5)
        self.rule("NOT_SURE", "simple_ovarian_cyst", size_cm=5.1)
        self.rule("NOT_SURE", "ovarian_cyst", size_cm=3)
        self.rule("NOT_SURE", "other")

    def test_only_a_real_treatment_counts_as_failed(self):
        iron = [{"name": "iron tablets", "result": "failed"}]
        both = iron + [{"name": "tranexamic acid", "result": "helped"}]
        for kind in ("not_treatment", "unclear"):
            for name in ("heavy_bleeding", "endometriosis"):
                self.rule("NOT_SURE", name, treatments_tried=iron, kind=kind)
            self.rule("NOT_SURE", "fibroid", symptoms=["heavy_bleeding"], treatments_tried=iron, kind=kind)
            self.rule("NOT_SURE", "fibroid", size_cm=4, treatments_tried=iron, kind=kind)  # still careful
        # The real treatment helped and only the iron failed, so nothing real has failed.
        case = {"paper": {"reason": ok("AUB"), "treatments_tried": ok(both)}}
        one = {**sort([("heavy_bleeding", "AUB")]), "treatments": [
            {"name": "iron tablets", "kind": "not_treatment"}, {"name": "tranexamic acid", "kind": "medicine"}]}
        self.assertEqual(answer(case, one, one)["rule_ids"], ["ICMR_NOT_SURE"])
        # One AI answer out of two, or none, is not enough.
        case = {"paper": {"reason": ok("menorrhagia"), "treatments_tried": ok([{"name": "tablets", "result": "failed"}])}}
        yes = {**sort([("heavy_bleeding", "menorrhagia")]), "treatments": [{"name": "tablets", "kind": "medicine"}]}
        self.assertEqual(answer(case, yes, yes)["rule_ids"], ["ICMR_REASON_LISTED"])
        for sorts in ([yes, {**yes, "treatments": []}], [yes], []):
            self.assertEqual(answer(case, *sorts)["rule_ids"], ["ICMR_NOT_SURE"])

    def test_age(self):
        self.assertIn("SECOND_OPINION_UNDER_40", run("fibroid", age=39)["rule_ids"])
        self.assertIn("SECOND_OPINION_UNDER_40", run(age=39)["rule_ids"])  # also with no reason
        self.assertNotIn("SECOND_OPINION_UNDER_40", run("fibroid", age=40)["rule_ids"])
        self.rule("REASON_NOT_TO", "pain")  # age missing: she still hears the rule for her reason
        self.assertNotIn("SECOND_OPINION_UNDER_40", run("pain", age=39, voice={"age": ok(45)})["rule_ids"])

    def test_second_opinion_line_for_every_age(self):
        doubt = {"value": 35, "status": "unclear", "confirmed": False}
        for got, wanted in ((run("pain", age=39), "s_rule_age"), (run("pain", age=40), "s_rule_age_if"),
                            (run("pain", age=62), "s_rule_age_if"), (run("pain"), "s_rule_age_if"),
                            (run("pain", voice={"age": doubt}), "s_rule_age_if"),
                            (run("pain", age=39, voice={"age": ok(45)}), "s_rule_age_if")):
            self.assertEqual([name for name in got["sentence_ids"] if name.startswith("s_rule_age")], [wanted])
        self.assertNotIn("SECOND_OPINION_UNDER_40", run("pain", age=40)["rule_ids"])

    def test_children_line_for_everyone_but_danger(self):
        for name in (None, "pain", "fibroid", "prolapse_severe", "other", "fibroid pain"):
            self.assertEqual(run(name, age=50)["sentence_ids"][-2:], ["s_rule_children", "s_ask_doctor"], name)
        for got in (run("possible_cancer"), run("pain", signs=["soaking_pads"])):
            self.assertEqual(got["sentence_ids"], [])

    def test_small_fibroid_with_heavy_bleeding_stays_not_sure(self):
        failed = [{"name": "tablets", "result": "failed"}]
        for more in ({}, {"treatments_tried": failed}, {"age": 45}, {"age": 38}):
            got = run("fibroid", size_cm=3.5, symptoms=["heavy_bleeding"], **more)
            self.assertEqual(got["rule_ids"][-1], "ICMR_NOT_SURE", more)
            self.assertIn("s_not_sure", got["sentence_ids"])

    def test_reason_doubt(self):
        self.assertEqual(run()["category"], "missing")
        self.assertEqual(run("fibroid pain")["category"], "unclear")
        self.assertEqual(run("fibroid", voice={"reason": ok("dard")}, voice_category="pain")["category"], "unclear")
        self.assertEqual(run(voice={"reason": ok("dard")}, voice_category="pain")["category"], "pain")
        unconfirmed = {"reason": {"value": "dard", "status": "read", "confirmed": False}}
        self.assertEqual(run(voice=unconfirmed, voice_category="pain")["category"], "unclear")
        case = {"paper": {"reason": ok("operation")}}  # the sorter quotes words that are not there
        self.assertEqual(answer(case, sort([("pain", "dard")]), sort([("pain", "dard")]))["category"], "unclear")

    def test_paper_in_doubt(self):
        """Her voice can't replace an unclear reason or treatment on the paper. Her age and problems it can."""
        no = {"value": None, "status": "unclear", "confirmed": False}  # also what "No" to a value leaves behind
        failed, bleeding = [{"name": "tablets", "result": "failed"}], ["heavy_bleeding"]
        def case(paper, **voice):
            return {"paper": paper, "voice": {name: ok(value) for name, value in voice.items()}}
        def got(category, case):
            texts = reason_texts(case)
            one = {**sort(*([(category, texts[name])] if texts[name] else [] for name in ("paper", "voice"))),
                   "treatments": [{"name": "tablets", "kind": "medicine"}]}
            return answer(case, one, one)
        for doubt in (no, {"value": None, "status": "odd", "confirmed": False}, {"value": "x", "status": "read", "confirmed": False}):
            self.assertEqual(got("pain", case({"reason": doubt}, reason="dard"))["category"], "unclear", doubt)
        missing = {"value": None, "status": "missing", "confirmed": False}
        self.assertEqual(got("pain", case({"reason": missing}, reason="dard"))["category"], "pain")
        self.assertEqual(got("pain", case({}, reason="dard"))["category"], "pain")  # she has no paper
        # Danger and "get this checked" still count.
        self.assertEqual(got("possible_cancer", case({"reason": no}, reason="cancer"))["stop"], "see_doctor_soon")
        self.assertEqual(got("white_discharge", case({"reason": no}, reason="safed pani"))["get_checked"], ["white_discharge"])
        # Treatments: no "failed" from her voice alone, so not on ICMR's list for surgery.
        paper = {"reason": ok("AUB")}
        self.assertEqual(got("heavy_bleeding", case(paper, treatments_tried=failed))["rule_ids"], ["ICMR_REASON_LISTED"])
        unclear = case({**paper, "treatments_tried": no}, treatments_tried=failed)
        self.assertEqual(got("heavy_bleeding", unclear)["rule_ids"], ["ICMR_NOT_SURE"])
        self.assertEqual(to_judge(unclear)["treatments"], [])
        # A small fibroid must stay "not sure" when one source gives a problem or a failed treatment.
        small = {"reason": ok("fibroid"), "size_cm": ok(4)}
        for one in (case({**small, "treatments_tried": no}, treatments_tried=failed), case({**small, "symptoms": no}, symptoms=bleeding),
                    case({**small, "symptoms": ok([])}, symptoms=bleeding), case({**small, "treatments_tried": ok([])}, treatments_tried=failed)):
            self.assertEqual(got("fibroid", one)["rule_ids"], ["ICMR_NOT_SURE"], one)
        # Her own age counts.
        self.assertIn("SECOND_OPINION_UNDER_40", got("pain", case({"reason": ok("dard"), "age": no}, age=35))["rule_ids"])

    def test_two_sorts_must_agree(self):
        case = {"paper": {"reason": ok("gaath")}}
        fibroid, cyst = sort([("fibroid", "gaath")]), sort([("ovarian_cyst", "gaath")])
        self.assertEqual(answer(case, fibroid, fibroid)["category"], "fibroid")
        got = answer(case, fibroid, cyst)
        self.assertEqual((got["category"], got["sentence_ids"][:2]), ("unclear", ["s_rule_age_if", "s_reason_unclear"]))
        # One sort is enough to be careful: danger, and "get this checked".
        self.assertEqual(answer(case, fibroid, sort([("possible_cancer", "gaath")]))["stop"], "see_doctor_soon")
        self.assertEqual(answer(case, fibroid, sort([("white_discharge", "gaath")]))["get_checked"], ["white_discharge"])

    def test_backup_when_gemini_fails(self):
        def backup(words, *sorts):
            return answer({"paper": {"reason": ok(words), "age": ok(34)}}, *sorts)
        for words in ("Fibroid.", "WD++", "सफेद पानी"):
            self.assertNotIn(backup(words)["category"], ("unclear", "missing"), words)
        got = backup("fibroid nahi, kuch aur")  # contains a known word, but is not that phrase
        self.assertEqual((got["category"], got["sentence_ids"]),
                         ("unclear", ["s_rule_age", "s_reason_not_checked", "s_rule_children", "s_ask_doctor"]))
        self.assertEqual(backup("gaath", sort([("fibroid", "gaath")]))["category"], "unclear")  # one sort is not two
        self.assertEqual(backup("gaath", sort([("possible_cancer", "gaath")]))["stop"], "see_doctor_soon")
        for words in ("cancer ho sakta hai", "कैंसर", "कर्करोग", "postmenopausal bleeding"):
            self.assertEqual(backup(words)["stop"], "see_doctor_soon", words)
        self.assertFalse(set(PHRASES) & set(DANGER_REASONS))

    def test_backup_danger_words(self):
        """With Gemini down. The other half are look-alikes that must not send her to the urgent screen."""
        def backup(words):
            return answer({"paper": {"reason": ok(words)}})
        for words in ("bleeding after sex", "Post-coital bleeding", "PCB", "संबंधानंतर रक्त जातं म्हणून", "शारीरिक संबंध के बाद खून आता है",
                      "sambandh ke baad khoon aata hai"):
            self.assertEqual((backup(words)["stop"], backup(words)["category"]), ("see_doctor_soon", "bleeding_after_sex"), words)
        for words in ("PMB, periods stopped 5 yrs back", "bleeding again after her periods had stopped", "रजोनिवृत्तीनंतर रक्तस्राव",
                      "माहवारी बंद होने के दो साल बाद फिर खून आया", "पाळी बंद झाल्यानंतर पुन्हा रक्त गेलं", "mahwari band hone ke baad khoon aaya"):
            self.assertEqual((backup(words)["stop"], backup(words)["category"]), ("see_doctor_soon", "bleeding_after_menopause"), words)
        for words in ("माहवारी बंद ही नहीं होती, फिर फिर खून आता है", "पाळी बंद होत नाही, पुन्हा पुन्हा रक्त जातं", "periods haven't stopped, bleeding again and again",
                      "mahwari band nahi hoti, phir khoon aata hai", "pain after sex", "heavy bleeding after delivery", "पाळीत खूप रक्त जातं", "fibroid"):
            self.assertIsNone(backup(words)["stop"], words)

    def test_discharge_words(self):
        for words in ("safed pani ki wajah se", "अंगावरून पांढरं जातं", "pandhra pani jata"):
            self.assertEqual(answer({"paper": {"reason": ok(words)}})["get_checked"], ["white_discharge"], words)

    def test_danger_first(self):
        for got, stop in ((run("fibroid", size_cm=3, hb=6.9), "go_now"),
                          (run("fibroid", signs=["bleeding_after_sex"]), "see_doctor_soon"),
                          (run("possible_cancer"), "see_doctor_soon"),
                          (run("pain", symptoms=["severe_pain"]), "go_now")):
            self.assertEqual((got["stop"], got["rule_ids"], got["sentence_ids"]), (stop, [], []))
        self.assertIsNone(run("fibroid", hb=7)["stop"])

    def test_get_checked_first(self):
        for words in ("WD", "leucorrhoea", "सफेद पानी", "सफ़ेद पानी", "पांढरं पाणी", "पांढऱ्या पाण्यामुळे पांढरे पाणी"):
            got = run("other", words)
            self.assertEqual((got["get_checked"], got["sentence_ids"][0]), (["white_discharge"], "s_get_checked"), words)
        self.assertEqual(run("pain", get_checked=["not_sure:severe_pain"])["sentence_ids"][0], "s_get_checked")
        self.assertEqual(run("pain")["get_checked"], [])

    def test_bad_input_never_crashes(self):
        for case in ({}, {"paper": None, "voice": []}, {"paper": {"age": 3, "symptoms": {"value": [{}]}}}, {"danger": {"signs": 5}}):
            self.assertEqual(answer(case)["sentence_ids"][-1], "s_ask_doctor")

    def test_every_id_has_words(self):
        code = Path("api/advice.py").read_text("utf-8")
        words = Path("public/advice/sentences.js").read_text("utf-8")
        for name in set(re.findall(r'"([sq]_[a-z_]*[a-z])"', code)) | {"s_rule_cervicitis", "s_rule_pain", "s_reason_missing", "s_reason_unclear"}:
            self.assertIn(f"  {name}: w(", words)


class Score(unittest.TestCase):
    """The AI only judges. These try to make it push the score up, or change something else."""

    def setUp(self):
        self.case = {"paper": {"reason": ok("heavy bleeding"), "age": ok(45), "symptoms": ok(["heavy_bleeding"]),
                               "treatments_tried": ok([{"name": "tablets", "result": "failed"}])}}
        self.good = {**sort([("heavy_bleeding", "heavy bleeding")]), "treatments": [{"name": "tablets", "kind": "medicine"}],
                     "fit": {"answer": "yes", "words": "heavy bleeding", "problem": "heavy_bleeding"}}

    def score(self, one=None, two=None, case=None):
        case, sorts = case or self.case, [one or self.good, two or one or self.good]
        return score_case(case, reason_texts(case), answer(case, *sorts), sorts)

    def unclear(self, *args, **more):
        return [check["id"] for check in self.score(*args, **more)["checks"] if not check["clear"]]

    def test_full_score(self):
        got = self.score()
        self.assertEqual((got["clear"], got["total"]), (4, 4))

    def test_both_answers_must_agree(self):
        for bad in ({"fit": {"answer": "no", "words": "", "problem": ""}}, {"fit": None}, {"fit": "yes"}):
            self.assertEqual(self.unclear(self.good, {**self.good, **bad}), ["fit"], bad)
        for bad in ("not_treatment", "unclear", "made_up", None, {}):
            two = {**self.good, "treatments": [{"name": "tablets", "kind": bad}]}
            self.assertEqual(self.unclear(self.good, two), ["treatments_tried"], bad)

    def test_made_up_quotes_do_not_count(self):
        for fit in ({"answer": "yes", "words": "large fibroid", "problem": "heavy_bleeding"},
                    {"answer": "yes", "words": "", "problem": "heavy_bleeding"},
                    {"answer": "yes", "words": "heavy bleeding", "problem": "pain"}):
            self.assertEqual(self.unclear({**self.good, "fit": fit}), ["fit"], fit)
        for treatments in ([{"name": "injections", "kind": "medicine"}], [], None, "x", [5],
                           [{"name": "tablets", "kind": "medicine"}, {"name": "tablets", "kind": "unclear"}]):
            self.assertEqual(self.unclear({**self.good, "treatments": treatments}), ["treatments_tried"], treatments)

    def test_extra_ai_fields_change_nothing(self):
        self.assertEqual(self.score({**self.good, "score": 99, "age": 20, "needs_surgery": "yes"}), self.score())

    def test_only_confirmed_values_count(self):
        paper = self.case["paper"]
        def without(name, item):
            return {"paper": {**paper, name: item}}
        doubt = {"value": 45, "status": "read", "confirmed": False}
        self.assertEqual(self.unclear(case=without("age", doubt)), ["age"])
        self.assertEqual(self.unclear(case=without("symptoms", ok([]))), ["fit"])
        self.assertEqual(self.unclear(case={**self.case, "voice": {"age": ok(35)}}), ["age"])
        for value in ([], [{"name": "tablets", "result": "unknown"}]):
            self.assertEqual(self.unclear(case=without("treatments_tried", ok(value))), ["treatments_tried"])

    def test_no_score_with_danger_or_one_answer(self):
        case = {**self.case, "danger": {"signs": ["soaking_pads"]}}
        self.assertIsNone(self.score(case=case))
        self.assertIsNone(self.score(self.good, {**self.good, "paper": [("possible_cancer", "heavy bleeding")]}))
        texts = reason_texts(self.case)
        for sorts in ([], [self.good]):
            self.assertIsNone(score_case(self.case, texts, answer(self.case, *sorts), sorts))

    def test_reason_icmr_says_not_to_is_never_full(self):
        case = {"paper": {**self.case["paper"], "reason": ok("safed pani"), "symptoms": ok(["white_discharge"])}}
        one = {**self.good, "paper": [("white_discharge", "safed pani")],
               "fit": {"answer": "yes", "words": "safed pani", "problem": "white_discharge"}}
        self.assertEqual(self.unclear(one, case=case), ["fit"])

    def test_size_and_degree_only_where_needed(self):
        def ids(category, **paper):
            case = {"paper": {**self.case["paper"], "reason": ok("x"), **paper}}
            return {check["id"]: check["clear"] for check in self.score({**self.good, "paper": [(category, "x")]}, case=case)["checks"]}
        self.assertIs(ids("fibroid")["size"], False)
        self.assertIs(ids("fibroid", size_cm=ok(6))["size"], True)
        self.assertIs(ids("prolapse")["degree"], False)
        self.assertIs(ids("prolapse_severe")["degree"], True)
        self.assertFalse({"size", "degree"} & set(ids("pain")))

    def test_score_never_changes_the_advice(self):
        bad = {**self.good, "fit": None}
        for one in (self.good, bad):
            async def twice(facts):
                return [one, one]
            with patch("api.advice.sort_twice", twice):
                part, score, _ = asyncio.run(work_out(self.case))
            self.assertEqual(part, answer(self.case, self.good, self.good))
            self.assertNotIn("score", part)
        self.assertEqual(score["clear"], 3)

    def test_ai_is_sent_only_what_is_needed(self):
        case = {"paper": {**self.case["paper"], "hospital": ok("Made-up Hospital"), "symptoms": {**ok(["pain"]), "confirmed": False}}}
        self.assertEqual(to_judge(case), {"treatments": ["tablets"], "problems": []})

    def test_nothing_given_needs_no_ai(self):
        part, score, _ = asyncio.run(work_out({}))
        self.assertEqual((part["category"], score["clear"], score["total"]), ("missing", 0, 4))

    def test_bad_input_never_crashes(self):
        for case in ({"paper": {"treatments_tried": ok([5, {"name": 3, "result": "failed"}]), "symptoms": ok([{}])}},
                     {"paper": {"treatments_tried": ok("x"), "symptoms": ok(3)}}, {"paper": None, "voice": []}):
            texts = reason_texts(case)
            score_case(case, texts, answer(case), sample_sorts(case, texts))

    def test_every_point_has_a_guideline_line(self):
        self.assertEqual(set(GUIDELINE["checks"]), {"reason", "fit", "treatments_tried", "age", "size", "degree"})


if __name__ == "__main__":
    unittest.main()
