# ARE u correct?

ARE (**Automatic Response Evaluation**) checks AI-generated answers against a factual rubric. It records evidence for each decision and sends uncertain cases for human review.

[Project website and worked example](https://wwwitkowski.github.io/are-you-correct/)

## What ARE does

- Checks required facts, optional details, and acceptable wording against a rubric you provide.
- Flags factual errors and missing information, and records the passages that support each judgment.
- Supports a second judge and routes cases that need human review to a review queue.

Use it to compare model answers in a specialist domain, check for regressions after a model or prompt update, or review candidate labels before using them in a benchmark or training dataset.

## Worked example

The website walks through four answers about a fictional returns policy. The examples show what happens when an answer is correct, leaves out a required detail, gives the wrong deadline, or adds a claim the rubric cannot verify. The rubric, answers, and saved judgments are available for download.

## Development status

**ARE is in active development.** This repository currently contains the project website and a synthetic offline example. The evaluation engine is being prepared for release.
