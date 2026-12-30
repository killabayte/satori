# How to choose the next question

**Hypothesis.** A short probe that separates two plausible reasons for difficulty will improve performance on a fresh task compared with repeating an explanation. This is a design hypothesis. No learner study has been run here.

The first version uses one set of rules for what counts as evidence. Each mode has a separate interface, content and session state. No family context belongs in an engineering conversation.

## A five-minute family activity

Put ten paper squares on the table and set three aside out of view. If the screen is used, it already shows seven lanterns. An adult reads the question aloud. Allow pointing, speaking or moving objects. The suggested duration is a starting point. Stop when the child wants to stop.

| Observation | Tutor move | What remains uncertain |
| --- | --- | --- |
| First response is three | Move to a new problem about pencils. Ask the child to show how they knew. | An isolated hit can be a guess. |
| Different answer or pass | Keep seven and ten fixed. Repeat the question in Russian. | Understanding the English, attention and number sense are all possible factors. |
| Correct after translation | Teach the phrase “how many more”, then change seven to eight. | Repeating the task may have helped, independently of language. |
| Still unsure | Show three unlit outlines. If needed, demonstrate with fingers. | Counting empty spaces does not establish mental subtraction. |
| New problem | Change both the numbers and the objects. Record the result separately from assisted practice. | A same-day response is not a delayed recall test. |

The pencil check is in Russian. It provides evidence on the arithmetic goal only. On another day check the language separately with an easy quantity. Use nine objects out of ten, then switch to an instruction like “put one under the cup” if the child wants another activity.

Two other packs are worth trying on paper first. For logic, build a repeating pattern and ask the child to catch an adult's deliberate error. For storytelling, invite two endings to the same picture and ask which detail made each ending possible. Curiosity, explanations and choices can be recorded by the adult privately. A creativity score would tell us little.

## An engineering decision under pressure

The engineer already runs production systems. Start at the boundary between technical evidence and business risk.

**Case.** A random 10% ranking canary shows an 8% relative CTR lift after six hours. Its p95 is 145 ms against a 200 ms SLO. Purchase labels mature after 48 hours. A campaign ends tonight.

1. State a decision before seeing alternatives. Ask for the fact that would reverse it.
2. If the learner relies on CTR, introduce an unavailable but eye-catching item. Ask how to measure value.
3. If the learner holds exposure, reveal that returning users are overrepresented. Ask how to audit assignment and tracking before trusting the lift.
4. If the learner stops the rollout, ask what information is lost and how much delay is acceptable.
5. The CFO wants a short explanation. Require one trade-off, an owner, a trigger and a time to revisit.
6. Transfer to a support bot with delayed repeat-contact outcomes. Ask for an unaided decision before showing the rubric.

A defensible decision might be to keep a capped sample while validating assignment, if exposure is affordable. A broken allocation or a breached loss limit could justify rollback. The exercise tests what would change a decision. A universal 10% rule would defeat that purpose.

The offline version uses a checklist for self-assessment. In a separate chat, the mentor prompt asks for evidence from the learner's own words. Both methods have limits. Review the recommendation and the evidence independently.

## The smallest useful architecture

| Component | Today | Next experiment |
| --- | --- | --- |
| Lesson | Authored case, answer key or rubric, alternate question, transfer task | Small versioned packs with prerequisites and reviewed variants |
| Selection | Explicit transitions in [core.js](../src/core.js) | Select the least intrusive probe that separates likely explanations |
| Tutor | Local UI and two optional prompts | One adult model adapter proposes one question and cites the relevant part of the attempt |
| Checks | Integer comparison or self-review | Keep exact checks in code. Have a human audit model feedback against a rubric. |
| Memory | Cleared on reset, reload or mode change | Optional local, separate records for each learner, with inspect and delete controls |
| Review | A next-day paper exercise or later case | Offer an unseen variant when due. Keep support level visible. |

A possible local record is shown below. This is a proposed format, separate from the current in-memory demo.

```json
{
  "skill": "math.complement_to_ten",
  "task": "lanterns.en.7",
  "first_attempt": "pass",
  "support": ["translation", "empty_slots"],
  "transfer": { "task": "pencils.ru.6", "result": "correct", "support": [] },
  "next_check": "new_context_next_day"
}
```

Use separate stores. Omit names, birthdays, audio, images, free text and workplace identifiers. A pass means unknown. A correct answer after help is assisted. Feedback cannot update this record directly. Keep the question selection and answer key outside the model. For the family path, a parent chooses or reviews every new card before use. For the adult path, consider a second model only if blind comparisons show it improves evidence quality enough to justify the extra work.

## A one-week pilot

| When | Family | Engineering |
| --- | --- | --- |
| Day 1 | Lanterns, then pencils. Note where support helped. | Ranking rollout. Write a three-sentence decision and evidence. |
| Day 2 | Use napkins, then one short English instruction with easy numbers. | Explain the difference between a proxy and an outcome without notes. |
| Day 4 | Let the child teach a toy or catch your pattern mistake. | Defend a code-assistant budget with delayed defect data. |
| Day 7 | Try a new story about ten places on a bus with two occupied. | Transfer to a new platform investment case. Change the constraint halfway through. |

Keep notes private. Count fresh tasks completed unaided out of fresh tasks attempted, by skill. Report skips and help separately. For engineering, show which rubric criteria emerged before feedback. For the family, also ask whether the child wants another activity. Stop early if frustrated. Two people can expose confusing tasks and poor questions. They cannot establish effectiveness for others.
