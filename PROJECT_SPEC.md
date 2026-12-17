# Project specification — fictional-character site

**Final implementation specification.** The site uses exactly three pages, one coherent form, and the public `level1-capstone` repository.

## Character, visitor, and smallest useful product

- Site title and fictional character: `Sherlock Holmes`
- Character is original / existing; source and planned credit if existing: `Existing character created by Sir Arthur Conan Doyle`
- Intended visitor and problem/interest: `Mystery readers who want a quick way to find a Sherlock Holmes case`
- User story (“As a ..., I want ..., so that ...”): `"As a mystery reader, I want to search Holmes cases by title, so that I can choose an interesting case to explore"`
- MVP — the smallest useful version: `A character introduction, three case records, and a title-search form.`
- What I will postpone/exclude: `Galleries, accounts, APIs, storage, payments, databases, storage, and additional pages.`

## Exactly three pages — content and navigation plan

Describe the implemented content and keep the three pages connected with shared navigation.

| File | Required purpose | My planned content |
| --- | --- | --- |
| `index.html` | Home and character profile | Introduce Sherlock Holmes, explain his detective skills and connection to Sir Arthur Conan Doyle, and plan a public-domain illustration with alternative text and credit. |
| `story.html` | Story/world; gallery optional | Describe Victorian London and briefly summarize the setting for Holmes’s three featured cases. An optional gallery could show period-style public-domain images with captions and credits. |
| `interactive.html` | One coherent Activity/Mission Finder form | Let visitors enter a fictional nickname and optionally search titles for a short Holmes case to explore. |

A meaningful original illustration is included on the home page with alternative text and a caption; source and character credits are documented.

- Home/profile rough wireframe: `header/navigation → title and introduction → character facts and image → footer`
- Story/world rough wireframe: `header/navigation → story heading → Victorian London context → featured cases → footer`
- Interactive rough wireframe (form, feedback, results): `header/navigation → nickname/query form → polite feedback/count → case results → footer`
- Shared navigation implemented on all three pages: `Profile, Story, and Case Finder` links with the current page identified
- Shared stylesheet/script paths: `css/style.css`, `js/script.js`.
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback: `Semantic headings and sections, associated labels, visible focus styles, and polite status regions keep the site usable at 320px and 1280px.`
- Outside text/image/character sources and final credits: `Sherlock Holmes is credited to Arthur Conan Doyle. The profile uses AI-generated image Sherlock.png based on the user's prompt; the source, creator, and license are documented in assets/images/README.md.`; also use [image planning](assets/images/README.md).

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

Plan a **required fictional nickname** and an **optional title keyword** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule. Returning focus to an invalid input is recommended.

| Starting condition/action | Implemented behavior | Planned wording/element/function names |
| --- | --- | --- |
| Initial page | All three records and count 3; no personalized greeting yet | `caseSearchForm`, `nicknameInput`, `titleQuery`, `greetingMessage`, `resultCount`, and `resultsList` |
| Empty or spaces-only nickname, even after a valid submission | Clear old personalized greeting, show helpful feedback, restore all three/count 3, and do not run query search | `handleSubmit(event)` with `if (!nickname)`, `renderCases(caseRecords)`, and `return` |
| Valid nickname with surrounding spaces | Use the trimmed nickname as safe literal greeting text; apply current query | Update `greetingMessage.textContent` safely |
| Valid nickname plus a matching query | Show only matching records and their count | “Welcome, Irene. 1 case found.” |
| Valid nickname plus no-match query | Remove old rows, show zero count and useful recovery feedback | “0 cases found. Try another title.” |
| Valid nickname plus empty/spaces-only query | Return/render all three records in a new array | Search with `""` or a trimmed empty query |
| Repeated submit or Enter | Prevent default navigation; read current values; replace prior rows; preserve source | `event.preventDefault()`, `handleSubmit(event)` |

- Parameterized search name/parameters/return: `searchCases(cases, query)` returns a new array of matching case objects
- Renderer name/parameter: `renderCases(results)`
- Submit handler and current-value flow: `handleSubmit(event)` prevents default, trims `nicknameInput.value` and `titleQuery.value`, validates the nickname, runs `searchCases`, and sends the result to `renderCases`
- Clear button: optional and not used in this implementation.

The supplied baseline criteria are the common target. The exact content and expected values match this specification and [TEST_PLAN.md](TEST_PLAN.md).

| Baseline criterion | Implemented or testable result |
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

No functional implementation or live deployment remains pending for this capstone. APIs, storage, backend, accounts, payments, frameworks, and new packages are outside the required scope.

[Back to README](README.md).
