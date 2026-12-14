# Build plan and walkthrough takeaway

**Week 7 preparation: write the plan and brief takeaway here. Do not implement the site yet.** Use the same `level1-capstone` repository in Week 8. Its final deadline, grading rubric, and defense logistics will be announced separately.

## Future implementation order

Put small achievable tasks in dependency order. These are proposed steps, not completed-work claims or a fixed course calendar.

| Order | Planned small result | What I will check before moving on |
| --- | --- | --- |
| 1 | Three-page content/structure and credits; shared paths | Each page exists; title/headings and `css/style.css`/`js/script.js` paths are correct. |
| 2 | Shared readable layout and navigation | All three pages share navigation and stylesheet, and fit 320px and 1280px screens. |
| 3 | Three consistent records and pure normalized title search | The records use string `title`/`topic` values and numeric `minutes`; search uses a normalized query and a new returned array. |
| 4 | Safe reusable renderer, count, initial all-three display | `renderCases(results)` clears results once, creates fresh elements, uses `textContent`, and displays count 3 initially. |
| 5 | Nickname/query form submit, JavaScript validation, normal/invalid paths | Enter and button submit prevent navigation; valid and invalid nicknames produce the planned visible states. |
| 6 | Planned regression, keyboard/layout/Console checks and repairs | The test-plan actions work repeatedly; no unexpected Console errors or keyboard/layout problems remain. |
| 7 | Eventual publication, README evidence, and explanation after Week 8 instructions | The repository is public, the README is complete, and the implementation matches the plans. |

- One scope risk: `A large visual gallery or extra features could leave insufficient time for form behavior and testing.`
- A smaller fallback that preserves the useful core: `Keep only one meaningful public-domain image and the three search results.`
- One feature I will postpone: `An optional gallery or decorative design beyond the required layout.`

## Trace the planned valid path

Use your intended element/function names. Explain: form submit/Enter → prevent default → read current nickname/query → trim nickname → valid decision → safe greeting → normalized title search → new returned array → renderer replaces rows → supplied-result count/feedback.

My planned trace: `submit/Enter -> handleSubmit(event) -> preventDefault() -> trim inputs & reject empty nickname -> update greetingMessage -> renderCases(searchCases(caseRecords, query)) -> update DOM rows, count, and feedback.`

Why empty/spaces-only query with a valid nickname shows all three: `The query is trimmed and lowercased, but an empty normalized query matches every title. The search returns a new array containing all three case objects.`

Where/how I will preserve the three-record source: `The three objects will remain in an unchanged caseRecords array. searchCases will create and return a separate result array, while only renderCases changes the DOM.`

## Trace the planned invalid-nickname path

Explain: current nickname → trim → empty decision → clear old personalized greeting → helpful feedback → render full source/count 3 → leave handler without running query search. The query must not hide records when the required nickname is invalid.

My planned trace: `If nicknameInput is blank on submit, handleSubmit clears the greeting, renders all 3 default caseRecords with feedback, and exits before filtering by titleQuery.`


Why clear old output and keep form controls usable: `Clearing the old greeting and rows prevents misleading output on invalid submissions, while keeping the form editable lets the user enter a valid nickname and resubmit.`

## Friday walkthrough — brief takeaway, no separate essay

- Route/date: live teacher walkthrough / shared deck and guides, with date: `December 11, 2026`
- One useful takeaway about a decision or sequence: `Plan the invalid nickname branch before search and rendering, because it must restore all records without calling the search function.`
- How it affects my plan: `The submit handler will validate the nickname first, then branch immediately to the invalid or valid path.`
- Current file or starting point: `BUILD_PLAN.md`
- Next concrete implementation step for Week 8: `Create the three-page HTML structure and add the Sherlock Holmes character and profile content.`
- One question for instructor/TA: `For the multiple-match test, is title substring “of” acceptable, or would you prefer a themed common word?`

If called for Badge 3, save and leave current file, last observed result, and next step. Resume afterward. Keep interview prompts, scores, and other students' information private.

[Back to README](README.md).
