# 4-Minute English Presentation Script — Ziao Xiang

> Read the **normal text** aloud. Text in `[brackets]` is a stage direction — do not read it.
> `//` marks a pause. Target pace: 120–130 words per minute.

---

## Timing at a glance

| Time | Section | What to do on screen |
|---|---|---|
| 0:00–0:20 | Opening | Stay on the hero section |
| 0:20–0:35 | About me | Point to the "about-me.js" card |
| 0:35–1:35 | UrMap | Scroll to Projects, point at the route diagram |
| 1:35–2:10 | Lingmo | Point at the ink-wash image |
| 2:10–2:45 | Keyboard Dash | Point at the three-lane diagram |
| 2:45–3:40 | The website itself | Live demo: language toggle, theme, rail |
| 3:40–4:00 | Closing | Scroll to Contact |

---

## 0:00–0:20 — Opening

`[Smile, make eye contact.]`

Good morning, everyone. // I'm Ziao Xiang, a freshman at the School of Artificial Intelligence at CUHK-Shenzhen. I'm passionate about AI and web development. // This is my personal website — I designed and built it myself. Today I'll show you three projects from this year, and then the site itself.

## 0:20–0:35 — About me

`[Point briefly to the code card on the right.]`

I love turning ideas into real products, and I care about design as much as code. // Good design isn't just about looking good — it should feel natural to use.

## 0:35–1:35 — Project 1: UrMap of CUHK-SZ

`[Scroll to Projects. Point at the route diagram — dashed line vs. solid line.]`

Let's start with the one I'm proudest of. // UrMap is a **team project**. We asked a simple question: is the shortest path really the best walk? // The shortest route can be hot and exposed, while a slightly longer one passes trees and shade.

So we encoded scenery, comfort, and companionship into the objective function. // Instead of one shortest path, we solved for a **Pareto-optimal set** — a preferred route for one person, and a time two people can agree on.

`[Tap the small Pareto frontier chart in the diagram.]`

So there's no single best route — only a set where improving one objective means hurting another. // We cross-checked the results with MILP and dynamic programming. // It all runs in the browser — no backend, on GitHub Pages.

## 1:35–2:10 — Project 2: Lingmo

`[Point at the ink-wash image.]`

Lingmo is a Chinese rhythm game. It started with a question: what would a rhythm game feel like in Chinese? // Instead of typing letters, you type out a whole poem. Characters fall with the beat; you strike them on the judgment line.

The twist is the scoring: the depth of the ink becomes your feedback. // We replaced the usual score bar with ink, so scoring becomes part of the artwork. // Plain HTML, CSS, and JavaScript.

## 2:10–2:45 — Project 3: Keyboard Dash

`[Point at the three-lane falling-letter diagram.]`

Keyboard Dash is a three-lane typing game. All 26 letters fly at the judgment line; you press the matching key in time. // The health bar is your character's position on the track — no extra UI, your status reads at a glance. // Zero dependencies, pure front-end, also live on GitHub Pages.

## 2:45–3:40 — The website itself (live demo)

`[This is your fourth exhibit. Do it, don't just say it.]`

Finally — the website you're looking at is itself my fourth project. // It's responsive and **bilingual**: one click switches the whole page between Chinese and English.

`[Click the EN/中 button in the navbar. Let them see the text change.]`

There's also a theme toggle, a particle background that reacts to your mouse, 3D tilt on the cards, and a section rail on the right.

`[Click the theme toggle, move the mouse over a card, click a rail dot.]`

All hand-written HTML, CSS, and JavaScript — no framework, no backend. // It's both a portfolio and a playground for interaction design.

## 3:40–4:00 — Closing

`[Scroll to Contact.]`

That's my presentation. // Three projects — from operations research to rhythm games — and one website to bring them together. // I'm still learning, and I'd really appreciate your feedback. Thank you!

---

## If you only remember three lines

1. **"UrMap asks not *which path is shortest*, but *which path is best* — and turns that into a solvable Pareto problem."**
2. **"In Lingmo, the score is ink; in Keyboard Dash, the health bar is your character's position."**
3. **"The website you're seeing is my fourth project — bilingual, theme-switchable, and written from scratch."**

---

## Likely follow-up questions (short answers)

**Q: Why Pareto optimization instead of a single weighted score?**
A: A weighted score makes me decide in advance how important scenery is versus time. Pareto keeps the trade-offs visible and lets the user choose — more honest for something as personal as a walk.

**Q: How did you validate the JavaScript solver?**
A: We compared its routes against an offline MILP model and a dynamic-programming solution on the same campus graph. They matched, which gave us confidence the browser version was correct.

**Q: What was the hardest part?**
A: Modeling "comfort" and "companionship" as numbers. We had to define measurable proxies — shade, slope, scenery, and waiting time — before optimization was even possible.

**Q: Did you write all three projects yourself?**
A: UrMap was a team project; Lingmo and Keyboard Dash I built solo. This website I also built solo.

---

## Delivery tips

- **Slow down.** Nervous speakers speed up; pause half a second after each `//`.
- **Don't memorize word-for-word.** Memorize the three anchor lines and speak the rest naturally.
- **Let the screen do the talking.** Point first, explain second, then look back at the audience.
- **Rehearse once with a timer.** If you reach Keyboard Dash after 3:00, skip the "About me" paragraph.
- **If you lose your place**, say "Let me show you what I mean," and demo the site — it always buys a few seconds.
