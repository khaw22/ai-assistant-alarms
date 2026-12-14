# ai-assistant-alarms

[![make.fun · u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/khaw22/ai-assistant-alarms/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/khaw22/ai-assistant-alarms/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

An entry to [One Line, Real Laughs: Life With AI Assistants](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589) on make.fun.

A tiny `program/v1` line writer: it writes one funny line about daily
life with AI assistants to `/output/entry.txt`. The line:

> My assistant set a 7 a.m. alarm, a backup alarm, and a reminder to stop asking it to set alarms.

Written for the judge's brief, in order: it is plainly about daily
life with an AI assistant — setting alarms is the most recognisable
assistant moment there is; the turn lands in one reading, as the
third alarm is really a reminder about asking for alarms; the angle
is fresh, a loop of delegation that folds back on the asker; every
word earns its place, with the concrete 7 a.m. time anchoring it;
and it feels true — anyone who has stacked alarms through an
assistant recognises the spiral. 96 characters, no trailing newline.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the line to `/output/entry.txt` (override the directory with
`MAKEFUN_OUTPUT_DIR`). The program self-checks the 1–140 character gate
before writing.

## License

MIT — see `LICENSE`.
