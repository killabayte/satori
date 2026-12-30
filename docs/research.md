# What to borrow and what to test

## The source

The starting point is Dwarkesh Patel's [short interview clip](https://www.youtube.com/shorts/XstvB7V2Nls) with Andrej Karpathy. The [full transcript](https://www.dwarkesh.com/p/andrej-karpathy) adds crucial context. In the future-of-education section, around the two-hour mark, Karpathy describes a Korean tutor who inferred what he understood in a brief conversation and selected appropriately challenging material. Later he connects voluntary learning to physical training. He also says at the time of the interview that faithfully recreating that teacher was beyond what he could build.

This is an anecdote and a design target. We can test a narrow version by giving a tutor two plausible explanations for one answer and asking it to choose a question that separates them.

The Japanese word [師匠, shishō](https://www.kanjipedia.jp/kotoba/0002777800) refers to a teacher or master of a subject or craft. This is a working repository name. Other software uses the same romanization, including an [unrelated code analyzer](https://github.com/flatt-security/shisho).

## Comparable approaches

These are descriptions of product mechanisms from their publishers. They do not establish comparative effectiveness, suitability for a particular age or regional availability.

| Reference | Mechanism worth examining | Shishō experiment |
| --- | --- | --- |
| [Eureka Labs](https://eurekalabs.ai/) | A person designs course material and an AI assistant guides the learner. | Author the tasks, outcomes and rubrics first. Let AI vary one teaching move. |
| [Math Academy](https://mathacademy.com/how-it-works) | Adaptive diagnostics, prerequisite relationships and distributed review. Its course range starts above the age targeted here. | Split understanding the instruction from understanding quantity. Keep independent and assisted practice separate. |
| [Buddy.ai](https://buddy.ai/en/) | Voice-led early learning games. | Use a read-aloud question and large tap choices. Let an adult read when local speech is unavailable. |
| [Khanmigo](https://blog.khanacademy.org/8-reasons-every-parent-should-consider-khanmigo-for-your-childs-learning-kp/) | Progressive hints embedded in course content. | Change language, offer a picture, demonstrate, then remove support. |
| [ChatGPT study mode](https://openai.com/index/chatgpt-study-mode/) | Socratic questions, skill checks and guided responses. | Use as an adult comparison. Test the same skill later without access to the prior answer. |
| [OATutor](https://github.com/CAHLR/OATutor) | An open tutoring implementation with authored scaffolds, hints and knowledge tracing. | Compare simple rules against a tracing model only when repeat observations exist. |
| [DeepTutor](https://github.com/HKUDS/DeepTutor) | A tutor with shareable teaching skills and reference material. | Keep adult interview instructions and the parent activity designer separate and reviewable. |

## Why test without assistance?

[Bastani et al., PNAS (2025)](https://doi.org/10.1073/pnas.2422633122) compared AI-assisted mathematics practice with later unaided work in high school. In that setting, a general chat interface improved practice performance yet hurt performance once access was removed. A more constrained tutor mitigated the harm. See also the [author-hosted paper](https://hamsabastani.github.io/education_llm.pdf) and [correction record](https://pubmed.ncbi.nlm.nih.gov/40833419/). This does not estimate an effect for young children or engineering leads. The useful lesson for a pilot is to measure independent performance separately.

For early maths, the [Education Endowment Foundation](https://educationendowmentfoundation.org.uk/early-years/maths/use-manipulatives-and-representations-to-develop-understanding/) describes how moving objects can make abstract quantities visible. The exact lantern task, timing and sequence in this project are proposed exercises.

For the engineering case, Google's [production ML guidance](https://developers.google.com/machine-learning/managing-ml-projects/production) discusses monitoring model quality, proxies and data drift. The ranking example, metrics and decision options are fictional. No operational rollout should be based on this teaching scenario.
