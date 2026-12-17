# Sherlock Holmes: Case Finder

**Final capstone project — 30 points**

A three-page fictional-character website about Sherlock Holmes. It includes a character profile, a story page, and an interactive case finder built with shared HTML, CSS, and browser JavaScript.

## My project details

- GitHub username: `aisha-ahmadi`
- Public repository: `https://github.com/aisha-ahmadi/level1-capstone`
- Character/site title: `Sherlock Holmes: Case Finder`
- Character source: Existing fictional character created by Arthur Conan Doyle
- Intended visitor: Mystery readers and teens interested in classic detective fiction
- Purpose: Help visitors discover and search three Sherlock Holmes case records by title
- Final status: Completed and locally tested
- GitHub Pages URL: Add the verified Pages URL here after Pages is enabled

## Pages

- `index.html` — Sherlock Holmes profile, character facts, and image
- `story.html` — Victorian setting, story information, and three featured cases
- `interactive.html` — nickname and title-keyword case finder

## Run locally

1. Open the project folder in VS Code.
2. Run `python3 -m http.server 4173` in the terminal.
3. Open `http://localhost:4173/` in a browser.

## Run or use the live site

Use the shared navigation to visit Profile, Story, and Case Finder. On the Case Finder page, enter a fictional nickname and an optional title keyword such as `baskervilles`, `of`, or `ocean`. Submit with the Search cases button or Enter.

## Implementation summary

- Exactly three linked HTML pages
- Shared CSS stylesheet for desktop and mobile layouts
- Semantic HTML, labels, keyboard focus, and readable status feedback
- Three JavaScript objects with string `title` and `topic` fields and numeric `minutes` fields
- Parameterized title search using a trimmed, lowercased query and an explicit `for...of`/`push` loop
- Separate safe result renderer using `textContent`, fresh elements, row replacement, and result count feedback
- Invalid nickname handling that restores all three records without searching
- Actual browser test observations in `TEST_PLAN.md`

## Image and character credit

Sherlock Holmes is a fictional character created by Sir Arthur Conan Doyle. The current PNG image and its source/creator/license must be documented accurately in `assets/images/README.md`.

## Submission

Before final submission:

1. Verify that GitHub Pages is enabled and the live URL works.
2. Replace the GitHub Pages placeholder with the verified URL.
3. Push the tested final commit.
4. Submit only `https://github.com/aisha-ahmadi/level1-capstone` in Moodle.
