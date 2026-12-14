# Project specification — fictional-character site

**Week 7 preparation: complete this plan; implementation remains pending.** Exactly three pages, one coherent form, and the same public `level1-capstone` repository continue into Week 8. Do not copy the private teacher implementation.

## Character, visitor, and smallest useful product

- Site title and fictional character: `Sherlock Holmes`
- Character is original / existing; source and planned credit if existing: `Existing character created by Sir Arthur Conan Doyle`
- Intended visitor and problem/interest: `Mystery readers who want a quick way to find a Sherlock Holmes case`
- User story (“As a ..., I want ..., so that ...”): `"As a mystery reader, I want to search Holmes cases by title, so that I can choose an interesting case to explore"`
- MVP — the smallest useful version: `A character introduction, three case records, and a title-search form.`
- What I will postpone/exclude: `Galleries, accounts, APIs, storage, payments, databases, storage, and additional pages.`

## Exactly three pages — content and navigation plan

Describe planned content only. Keep the HTML placeholders unchanged apart from appropriate title/heading/pending text; do not implement these sections or links this week.

| File | Required purpose | My planned content |
| --- | --- | --- |
| `index.html` | Home and character profile | Introduce Sherlock Holmes, explain his detective skills and connection to Sir Arthur Conan Doyle, and plan a public-domain illustration with alternative text and credit. |
| `story.html` | Story/world; gallery optional | Describe Victorian London and briefly summarize the setting for Holmes’s three featured cases. An optional gallery could show period-style public-domain images with captions and credits.l |
| `interactive.html` | One coherent Activity/Mission Finder form | Let visitors enter a fictional nickname and optionally search titles for a short Holmes case to explore. |

Plan at least one meaningful image for the completed site; no image download or implementation is required this week. A complete gallery is optional.

`Planning at least one meaningful public-domain illustration of Sherlock Holmes or an original illustration; no image download or implementation will be required this week.`

Use a one-line text layout for each rough wireframe, such as header/navigation -> main sections -> footer. No design tool, exported image, or extra essay is needed.

- Home/profile rough wireframe: `header/navigation → title and introduction → character facts and image → footer`
- Story/world rough wireframe: `header/navigation → story heading → Victorian London context → featured cases → footer`
- Interactive rough wireframe (form, feedback, results): `header/navigation → nickname/query form → polite feedback/count → case results → footer`
- Shared navigation I will implement in Week 8: `A shared header with Home, Story, and Case Finder links on all three pages`
- Shared stylesheet/script paths: `css/style.css`, `js/script.js`.
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback: `Use semantic headings and sections, associated labels, visible focus styles, and a polite status region. Test with no horizontal overflow at 320px and 1280px.`
- Outside text/image/character sources and planned credits: `Credit Sir Arthur Conan Doyle for creating Sherlock Holmes. Use a public-domain illustration with creator, source, license, alternative text, and caption documented in assets/images/README.md.`; also use [image planning](assets/images/README.md).

## Three fictional records — one consistent shape

Plan your own thematic values. Keep `title` and `topic` as strings and `minutes` as a number. Use titles with one-match and multiple-match query possibilities. This is Markdown planning data, not JavaScript implementation.

| Record | title (string) | topic (string) | minutes (number) |
| --- | --- | --- | --- |
| 1 | The Hound of the Baskervilles | Countryside mystery | 60 |
| 2 | A Scandal in Bohemia | Royal mystery | 45 |
| 3 | The Sign of the Four | Treasure mystery | 55 |

- Exact one-match query and expected title/count: `baskervilles` -> The Hound of the Baskervilles; count 1
- Exact multiple-match query and expected titles/count: `of` -> The Hound of the Baskervilles and The Sign of the Four; count 2
- Exact no-match query and expected count: `ocean` -> no titles; count 0

## One form — validation, search, and visible state

Plan a **required fictional nickname** and an **optional title query** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule. Returning focus to an invalid input is recommended; a new focus feature is not an extra preparation criterion.

| Starting condition/action | Required future behavior | My planned wording/element/function names |
| --- | --- | --- |
| Initial page | All three records and count 3; no personalized greeting yet | `caseSearchForm`, `nicknameInput`, `titleQuery`, `greetingMessage`, `resultCount`, and `resultsList` |
| Empty or spaces-only nickname, even after a valid submission | Clear old personalized greeting, show helpful feedback, restore all three/count 3, and do not run query search | `handleSubmit(event)` with `if (!nickname)`, `renderCases(caseRecords)`, and `return` |
| Valid nickname with surrounding spaces | Use the trimmed nickname as safe literal greeting text; apply current query | Update `greetingMessage.textContent` safely |
| Valid nickname plus a matching query | Show only matching records and their count | “Welcome, Irene. 1 case found.” |
| Valid nickname plus no-match query | Remove old rows, show zero count and useful recovery feedback | “0 cases found. Try another title.” |
| Valid nickname plus empty/spaces-only query | Return/render all three records in a new array | Search with `""` or a trimmed empty query |
| Repeated submit or Enter | Prevent default navigation; read current values; replace prior rows; preserve source | `event.preventDefault()`, `handleSubmit(event)` |

- Planned parameterized search name/parameters/return: `searchCases(cases, query)` returns a new array of matching case objects
- Search pattern: trim/lowercase query, compare lowercased `title.includes(...)`, explicit `for...of`/`push`, new returned array, no source mutation or DOM updates inside search.
- Planned renderer name/parameter: `renderCases(results)`
- Render pattern: clear once before loop, create fresh elements, set `textContent`, append, count supplied results, polite/no-match feedback.
- Planned submit handler and current-value flow: `handleSubmit(event)` will prevent default, trim `nicknameInput.value` and `titleQuery.value`, validate the nickname, run `searchCases`, and send the result to `renderCases`
- Explicit Clear button: optional and ungraded; it is not part of this required preparation contract.

## Observable acceptance criteria

These supplied baseline criteria are the common target. Customize the content/data and exact expected values in the sections above and [TEST_PLAN.md](TEST_PLAN.md); do not write another criteria essay. They are future targets, not claims of actual passes.

| Baseline criterion | Expected future result |
| --- | --- |
| Three-page site | Home/profile, story/world (gallery optional), and one interactive page use meaningful content and shared navigation. |
| Content and access | At least one meaningful image is planned for the completed site; character/outside sources are credited; images have useful alternatives/captions; pages are readable at 320/1280 with semantic structure and visible keyboard focus. |
| Initial and invalid nickname | Initial display has all three/count 3. Blank/spaces nickname clears old greeting, shows help, restores all three, and does not run query search, including after a valid search. |
| Valid greeting and title search | Trimmed nickname appears as safe text. My exact one/multiple/no-match queries display the expected titles/counts and useful zero-result feedback. |
| Normalization and optional query | Case/outer spaces do not change matches; valid nickname plus empty/spaces query returns all three in a new array. |
| Repeat and data flow | Enter/submit stays on the page, reads current input, uses a pure parameterized explicit loop, preserves source records, and replaces old rows with a count matching received results. |

## Scope boundaries and unresolved question

- Features deliberately excluded: APIs, storage, databases, accounts, payments, frameworks, Clear button, extra packages, and additional pages
- One question for instructor review: For the two-title multiple-match query, should I use `the`, `of`, or another title substring?

No functional implementation or live deployment is due in Week 7. APIs, storage, backend/accounts/payments/frameworks and new packages are outside the required scope. Week 8 deadline, final rubric, and defense logistics are to be announced.

[Back to README](README.md).
