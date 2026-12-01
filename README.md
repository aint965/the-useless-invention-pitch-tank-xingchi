# The Useless Invention Pitch Tank

[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/aint965/the-useless-invention-pitch-tank-xingchi/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/aint965/the-useless-invention-pitch-tank-xingchi/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![Node 22](https://img.shields.io/badge/Node-22-green)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty "The Useless Invention Pitch Tank"](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7) — a single line, 200 characters or fewer, selling a completely useless everyday invention to a sharp-tongued investor.

## The pitch

> Meet the SnoozeMaster: an alarm clock that snoozes itself before you wake up, so you'll never oversleep — or wake up. Investors, I already quit my job, so this has to work.

## Why this line

- **Named made-up object, plain everyday job, done worse than nothing:** the SnoozeMaster is an alarm clock — a device whose one job is waking you up — that snoozes itself before you even wake. It doesn't just fail at its job; it actively prevents the job from happening.
- **The joke lands on the first read:** the twist is the em-dash swerve — "so you'll never oversleep — or wake up" — the sales promise collapses into its own opposite in four words.
- **Absurdity followed through:** the logic holds together just long enough to become ridiculous. Never oversleeping sounds like a benefit until the sentence admits the price: never waking up at all.
- **Tight, closes on its strongest beat:** it sets up fast (name + job in the first clause), wastes no words, and ends on the desperate founder — "I already quit my job, so this has to work" — which is both the funniest line and the most investor-pitch sentence in it.
- **Spoken, confident and a little desperate:** it opens with "Meet the…" and addresses "investors" directly, like a founder on stage who has run out of runway and knows it.

## How the pitch was chosen

Candidates drafted and compared against the judge's criteria (most important first):

1. *The Doorbell That Rings After You Leave* — "it politely announces your visit to an empty house." Strong deadpan, but the payoff ("the market is everyone who has ever knocked") was generic, not specific.
2. *The ToastSaver* — "toasts your bread, then immediately untoasts it." Clever word, but the joke is a pun stretched across the line rather than a twist.
3. *The UmbrellaHat* — "an umbrella for your hat, so your hat stays dry while you drown." Funny image, but the absurdity isn't followed through — it stops at the image.
4. *The SnoozeMaster* (chosen) — the only candidate where the product's failure is the exact opposite of its job, the twist lands mid-sentence, and the close is spoken desperation.

## Revision rounds

- **Round 1 (draft):** "Investors, meet the SnoozeMaster 3000: an alarm clock that hits snooze on itself before you even wake up, so you will never oversleep — or ever wake up — and I need $200,000, mostly for rent." Defects: "3000" adds nothing; "even" wastes a word; the rent line undercuts the desperation with a second joke that fights the close.
- **Round 2 (final):** cut the model number, cut "even", replaced the money ask with "I already quit my job, so this has to work" — one closing beat instead of two, spoken directly to the investors, and the desperation is now the punchline rather than a price tag.
- **Round 3 (revision, 1 Dec 2026):** three defects fixed, each in its own edit with a run in between. (1) The program wrote blindly — a bad pitch, stray newline or over-long line would have shipped silently and failed the gate with Valid 0 — so `main.ts` now validates the pitch before writing (exactly one line, 1–200 non-blank characters, no `\n`/`\r`) and throws loudly otherwise. (2) The pitch itself was tightened twice: " — and investors," became ". Investors," so the desperate close lands as its own beat instead of trailing off the twist, and "hits snooze on itself" became "snoozes itself" — one verb doing three words' job, and funnier, since the clock performs the human's action on itself. 184 → 179 → 172 characters, same setup, same twist, same close. (3) The first self-check only validated the in-memory string, so a truncated or corrupted write would still have shipped unnoticed — `main.ts` now reads the file back after writing and throws unless it is byte-identical to the validated pitch with no trailing newline.

## How it works

`main.ts` runs on Node 22 with no dependencies and writes the pitch — deterministically, byte-identical on every run — to `/output/entry.txt`. Before writing it validates the pitch (exactly one line, 1–200 non-blank characters, no trailing newline) and after writing it reads the file back and throws unless it matches the validated pitch exactly.

```sh
node main.ts
cat /output/entry.txt
```
