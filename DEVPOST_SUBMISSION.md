# A11yClass - Devpost submission

## Elevator pitch

A11yClass is an offline course-page accessibility auditor that shows teachers which HTML barriers could block a screen reader or keyboard-only learner, then turns those barriers into ranked repairs and a print-ready IT handoff.

## Links

- Live demo: https://aariv.xyz/a11yclass/
- Source repository: https://github.com/draarivpatel-ui/a11yclass
- Demo video: `video/demo.mp4` in the source repository

## 30-second judge walkthrough

1. Open the live demo and click **Run 30s Judge Demo** above the fold. The button sits beside the problem statement and the live proof card.
2. In the first segment, the real parser and eight-check engine audit the synthetic **Needs repair** page, then the proof card reports the computed coverage, check totals, finding count and first ranked repair.
3. The flow scrolls to the per-check evidence, then loads **Borderline** and **Repaired** and re-audits each one with the same local engine so judges can compare real coverage transitions.
4. In the final segment, the demo generates the printable Markdown handoff, reports its computed byte size and checklist-row count, then returns to the verdict. No canned metric, upload, network call or AI runtime is involved.

## 60-second judge demo script

1. **0-10 seconds:** Open the live demo. The synthetic **Needs repair** course page is loaded and audited automatically. Point out the "Offline static app" pill and explain that pasted HTML is not uploaded.
2. **10-25 seconds:** In **Audit overview**, read the checklist coverage and the passed, borderline and failed totals. Point to **Fix these three first**, where each repair names the exact element reference, line and column.
3. **25-38 seconds:** Scroll through the **Per-check table** and **Element evidence**. Name the real checks shown there: Language attribute, Heading order and single H1, Form labels bound to inputs, Alt text presence and usefulness, Link text quality, Colour contrast from source hints, Focus-order and keyboard hazards, and Table header association.
4. **38-48 seconds:** Click the **Borderline** sample button and show its 50% checklist coverage. Click **Repaired** and show 100% coverage with no failing or borderline findings. Return to **Needs repair**.
5. **48-57 seconds:** In **Printable IT handoff**, click **Copy Markdown** or **Download Markdown**, then point to the print summary with coverage, top repairs, checklist rows and audit assumptions.
6. **57-60 seconds:** Close with the honest limit: this is static checklist coverage for triage, not WCAG certification or proof that a page is accessible.

## Inspiration

A course page can look normal to a teacher while a screen reader or keyboard-only student cannot find the reading or submit work. The most painful part is that the teacher may never learn there was a problem. A11yClass was built to make those invisible barriers visible before publication.

## What it does

A11yClass audits synthetic or permission-cleared course-page HTML locally in the browser. It runs eight named checks covering language, headings, form labels, alternative text, link text, colour contrast, focus hazards and table header association. Each finding names the exact source element, severity, learner impact and a concrete repair.

The report includes a per-check table, a ranked "fix these three first" list, element evidence and a printable IT handoff. The score is checklist coverage only: passed checks count as one, borderline checks count as half and failed checks count as zero across the eight prototype checks. It is not WCAG certification or compliance proof.

## How we built it

The prototype is a dependency-free static HTML, CSS and JavaScript app. A deterministic HTML tokenizer and parser preserve source lines and element references without executing pasted markup. The colour check implements sRGB relative luminance and reads inline styles plus limited Tailwind-style class hints. Missing colours use a clearly stated black-on-white fallback.

Node's built-in test runner exercises the parser, every check's pass, borderline and fail states, contrast math, ranking, report shape and malformed input. The committed screenshots and demo video are generated from the real static app.

## Challenges

Accessibility evidence is easy to overclaim. The hardest design decision was making the report useful without calling it certification. Borderline states are used when source evidence is real but incomplete, such as empty alt text that may or may not be intentional. The contrast report also names its fallback assumptions rather than pretending to know external CSS.

## Accomplishments

- The auditor runs offline with no runtime dependencies, accounts, uploads or student records.
- Every finding carries concrete element evidence, severity, learner impact and a repair.
- The three synthetic presets demonstrate failing, borderline and repaired states without using private course data.
- The printable handoff turns technical findings into a teacher-friendly artifact that can be shared with IT.
- The test suite covers deterministic parser behavior, contrast math, report shape and all eight checks.

## What we learned

A useful audit has to connect a rule to a learner task. "Missing label" matters because a student cannot know what answer a field wants. Positive tabindex matters because the reading and submission order can stop matching the page. Accessibility work needs both automated evidence and honest human testing.

## What's next

A browser extension or bookmarklet could compare source evidence with computed styles and live focus order. A school-friendly repair mode could suggest exact replacement markup for common learning-management-system widgets. Real screen reader testing with permissioned users would be essential before any broader release.

## AI assistance disclosure

AI assistance helped implement, test and document the prototype under Aariv Patel's direction. The project idea, target learner, safety constraints and submission decisions were human-directed. The app does not call an AI model at runtime, and all shipped examples are synthetic.

## Local verification

Requires Node.js 22 or newer. The exact test command is:

```sh
npm test
```

The package script runs `node --test` against the files in `test/`. Additional documented browser commands are `npm run browser:check` and `npm run shots`.
