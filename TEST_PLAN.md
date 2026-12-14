# Test plan — expected future outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: `Sherlock Holmes`
- Planned three titles:   
  1. `The Hound of the Baskervilles`
  2. `A Scandal in Bohemia`
  3. `The Sign of the Four`
- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count: `baskervilles` -> `The Hound of the Baskervilles`; count 1
- My multiple-match query and titles/count: `of` -> `The Hound of the Baskervilles` and `The Sign of the Four`; count 2
- My no-match query: `ocean` -> no titles; count 0

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input | Required expected outcome | My exact planned input/result detail |
| --- | --- | --- |
| Initial interactive page | All three records/count 3, no personalized greeting | Three case cards; count 3; no greeting |
| Submit empty nickname with any query | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run | Nickname "", query hound → “Enter a nickname to search,” greeting cleared, all 3 restored |
| Submit spaces-only nickname | Same invalid state; JavaScript trim/validation handles it | Nickname "   ", query hound → same invalid result |
| Submit valid nickname surrounded by spaces | Trimmed nickname in safe greeting; current query applied | Nickname "  Irene  ", query baskervilles -> greeting “Welcome, Irene.” and 1 result |
| Valid nickname plus one-match query | Exactly my matching title/count 1 | Nickname Irene, query baskervilles → the Baskervilles case; count 1 |
| Valid nickname plus multiple-match query | Exactly my matching titles/count | Nickname Irene, query of -> two of titles; count 2 |
| Valid nickname plus no-match query after a match | Old rows removed, count 0, recovery feedback; form remains usable | Nickname Irene, query ocean -> 0 cards; “No cases found. Try another title.” |
| Valid nickname plus mixed-case/outer-space query | Same matches as normalized query | Nickname Irene, query "  BASKERVILLES  " -> 1 card |
| Valid nickname plus empty query after filtering | All three restored; new returned array | Nickname Irene, query "" -> all 3 cards; count 3 |
| Valid nickname plus spaces-only query | Same all-three state | Nickname Irene, query "   " -> all 3 cards; count 3 |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search | First nickname Irene, query hound; then nickname " " with query hound -> greeting cleared, all 3 restored |
| Nickname `<b>Sky</b>` with a valid query | Literal characters in greeting, not interpreted HTML | Nickname <b>Sky</b>, query hound -> greeting displays <b>Sky</b> literally |
| Repeat matching/no-match/empty-query submissions | Current rows/count only; no stale/duplicate rows; source stays three | Each submission replaces prior cards; source remains exactly 3 objects |
| Press Enter in form | Same submit behavior as native button, no reload/navigation | Press Enter with valid values -> same result as the submit button, without navigation |
| Search function called with supplied collection/query | Explicit loop builds a new result array; no source edits or DOM changes inside search | searchCases(caseRecords, "of") returns a new array containing 2 objects only |

## Planned page, keyboard, and layout checks

| Future check | Expected outcome to describe with my design |
| --- | --- |
| All three pages and shared navigation | `index.html` links to `story.html` and `interactive.html`; each page provides links back to the shared destinations. |
| Images/content credits and alternatives | `The Hound of the Baskervilles` story and character credit Sir Arthur Conan Doyle. A public-domain image has meaningful alternative text and source/creator/license details. |
| Form label association and polite status | The nickname and title query inputs have associated `<label>` elements. Greeting, count, and feedback appear in polite status regions. |
| Tab/keyboard/focus | Links and form controls are reachable in natural tab order with visible keyboard focus. |
| 320 and 1280 CSS pixels | Content and controls remain readable with no horizontal page overflow. |
| Console through initial/valid/invalid/no-match/repeat | No unexpected JavaScript errors should appear in the browser Console. |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search: Call the form handler with an empty or spaces-only nickname and confirm it clears the greeting, renders the three source records, and never calls `searchCases`.

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
