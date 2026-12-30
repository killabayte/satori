# Satori · 悟り

**What should a tutor ask after a wrong answer?**

A child hears “How many more?” and answers “seven” when three lanterns are missing. Perhaps they counted the visible lanterns correctly. Asking the same question in a familiar language is a cheap way to test one explanation. Showing the empty spaces tests another.

An engineer sees better click-through and wants to ship a ranking model. Before teaching experimentation, ask how clicks could rise while purchases fall. The reply determines whether to practice metric selection, experiment design or a decision under uncertainty.

Satori is an early prototype for testing both conversations. The goal is to solve a new problem later without the tutor.

## Try it

| Experience | Start here | Who interacts with AI |
| --- | --- | --- |
| Family, about 5 min | Run the demo and select **С ребёнком**. For a fresh activity, paste [the parent prompt](prompts/parent.md) into a separate chat. | The adult prepares and checks a card. The child plays with an adult offline. |
| CTO and MLOps, about 10 min | Paste [the mentor prompt](prompts/mentor.md) into a fresh model chat and answer one question at a time. Or select **CTO / MLOps** in the demo. | The adult explains a decision to an AI interviewer using fictional data. |

The two plain-text prompts also work as starting points for a coding assistant. Ask it to run the selected prompt as a conversation without editing files. Russian is the default conversation language. Model quality and behavior vary.

### Build the offline demo

From this checkout, using Python 3.10+ and its standard library:

```sh
python3 build.py
open Satori.html  # macOS, or open the file in a browser
```

The generated file is self-contained. The UI is in Russian with spoken or parent-read English prompts. The demo uses authored branches. It does not call a model, grade speech, retain progress between sessions or send answers to a chat. **Послушать** uses a local system voice when one is available. The AI buttons display copyable instructions. Pasting them into a provider is a separate, manual step.

### Tests

```sh
node --test tests/*.test.js
```

Use Node 20+ and Python 3. Tests cover the lesson graph, generated markup and action handlers. For an optional browser check, build first, then run `python3 tests/smoke.py` with Python Playwright and Chromium installed.

## What to build next

- [Design, two teaching examples and a one-week pilot](docs/design.md)
- [The original interview, similar tools and evidence](docs/research.md)
- [Implementation sequence and acceptance checks](docs/roadmap.md)

All cases are fictional. Keep real learner data, personal recordings, company logs and credentials out of commits, issues and model prompts. An adult should lead the family activity and review any generated material first.
