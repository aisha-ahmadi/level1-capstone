# Test plan — final actual outcomes

**Final implementation testing is complete.** Results below record actual browser observations made for the Sherlock Holmes Case Finder.

- Character/site: `Sherlock Holmes`
- Planned three titles:   
  1. `The Hound of the Baskervilles` — 60 minutes
  2. `A Scandal in Bohemia` — 45 minutes
  3. `The Sign of the Four` — 55 minutes
- Execution status: **Built and locally tested on December 16, 2026**. Actual observations are recorded below.
- My one-match query and title/count: `baskervilles` -> `The Hound of the Baskervilles`; observed count 1
- My multiple-match query and titles/count: `of` -> `The Hound of the Baskervilles` and `The Sign of the Four`; count 2; title matching is based on the titles only
- My no-match query: `ocean` -> no titles; observed count 0

## Actual planned form results

| Actual action/input | Required outcome | Actual observation |
| --- | --- | --- |
| Initial interactive page | All three records/count 3, no personalized greeting | Passed locally: 3 cards, count 3, and no greeting |
| Submit empty nickname with any query | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run | Passed locally with nickname `""` and query `hound`: greeting cleared, 3 cards restored, and helpful feedback shown |
| Submit spaces-only nickname | Same invalid state; JavaScript trim/validation handles it | Passed locally with nickname `"   "`: trim produced an empty nickname, 3 cards restored, and no greeting |
| Submit valid nickname surrounded by spaces | Trimmed nickname in safe greeting; current query applied | Passed locally with `"  Irene  "` and `baskervilles`: greeting showed `Welcome, Irene.` and 1 card |
| Valid nickname plus one-match query | Exactly my matching title/count 1 | Passed: `The Hound of the Baskervilles`, count 1 |
| Valid nickname plus multiple-match query | Exactly my matching titles/count | Passed locally with query `of`: `The Hound of the Baskervilles` and `The Sign of the Four`; count 2 |
| Valid nickname plus no-match query after a match | Old rows removed, count 0, recovery feedback; form remains usable | Passed locally with query `ocean`: 0 cards and `No cases found. Try another title keyword.` |
| Valid nickname plus mixed-case/outer-space query | Same matches as normalized query | Passed locally with `"  BASKERVILLES  "`: 1 card |
| Valid nickname plus empty query after filtering | All three restored; new returned array | Passed locally: 3 cards restored after filtering |
| Valid nickname plus spaces-only query | Same all-three state | Passed locally with query `"   "` and nickname `Irene`: 3 cards |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search | Passed locally: invalid submission cleared the greeting, restored 3 cards, and skipped filtering |
| Nickname `<b>Sky</b>` with a valid query | Literal characters in greeting, not interpreted HTML | Passed locally: greeting displayed `Welcome, <b>Sky</b>.`; no HTML element was created |
| Repeat matching/no-match/empty-query submissions | Current rows/count only; no stale/duplicate rows; source stays three | Passed locally; `replaceChildren()` removed prior cards and the source array remained 3 objects |
| Press Enter in form | Same submit behavior as native button, no reload/navigation | Passed locally by pressing Enter in the title field with a spaces-only query; 3 cards with no navigation |
| Search function called with supplied collection/query | Explicit loop builds a new result array; no source edits or DOM changes inside search | Planned implementation inspection: `searchCases(cases, query)` uses `for...of`, `push`, and returns a separate array |

## Actual page, keyboard, and layout observations

| Actual check | Expected outcome | Actual observation |
| --- | --- | --- |
| All three pages and shared navigation | Home/profile, story, and interactive destinations and return paths | Local navigation links were present on all pages |
| Images/content credits and alternatives | Meaningful alternative text/caption and character/story credits | AI-generated Sherlock.png is displayed with descriptive alternative text and Holmes is credited to Arthur Conan Doyle |
| Form label association and polite status | Visible labels match controls; feedback/count updates | The nickname and query inputs have associated labels; status/count regions update during submissions |
| Tab/keyboard/focus | Reachable native controls/links, visible focus, no keyboard trap | Native links, inputs, and the submit button are keyboard reachable; the global `:focus` rule provides visible focus |
| 320 and 1280 CSS pixels | Readable content/controls without horizontal page overflow | Passed locally: at 320px scroll width was 320px and at 1280px scroll width was 1280px; the form and profile layout remained within the viewport |
| Console through initial/valid/invalid/no-match/repeat | No unexpected JavaScript errors | Local browser checks produced no JavaScript Console errors |

## Planned invalid-path trace check

How I verified that an invalid nickname restores all three without calling query search: a spaces-only nickname was submitted with the otherwise matching query `hound`. The greeting cleared, the status showed the invalid-nickname message, all 3 source records rendered, and the test result included no filtered output.

This is the shared test record for the final capstone. It does not include a Clear-button case or any separate Week 6 test report.

[Back to README](README.md).
