// Shared browser JavaScript

// Store the three fictional case records in one source array.
// Each record uses title and topic strings and a numeric minutes value.
const caseRecords = [
  { title: "The Hound of the Baskervilles", topic: "Gothic mystery, supernatural suspense, family secrets, deduction", minutes: 60 },
  { title: "A Scandal in Bohemia", topic: "Royal intrigue, clever deception, romance, identity", minutes: 45 },
  { title: "The Sign of the Four", topic: "Treasure hunt, betrayal, justice, adventure, friendship", minutes: 55 }
];

// Return a new array containing titles that match the normalized query.
// This function does not change caseRecords or update the page DOM.
function searchCases(cases, query) {
  const normalizedQuery = String(query).trim().toLowerCase(); // Normalize user input.
  const matches = []; // Create a separate array for matching records.

  for (const caseRecord of cases) { // Check each source record once.
    if (caseRecord.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(caseRecord); // Add only matching records to the new array.
    }
  }

  return matches;
}

// Render only the supplied result array and replace old DOM rows once.
function renderCases(results) {
  const resultsList = document.getElementById("resultsList");
  const resultCount = document.getElementById("resultCount");
  const statusMessage = document.getElementById("statusMessage");
  if (!resultsList || !resultCount || !statusMessage) return;

  resultsList.replaceChildren(); // Remove all previous case cards.

  for (const caseRecord of results) { // Create one fresh card for each result.
    const card = document.createElement("article");
    card.className = "result-card";

    const title = document.createElement("h3");
    title.textContent = caseRecord.title; // Add text safely, not as HTML.

    const topic = document.createElement("p");
    topic.textContent = `Themes: ${caseRecord.topic}`;

    const minutes = document.createElement("p");
    minutes.className = "minutes";
    minutes.textContent = `Reading time: ${caseRecord.minutes} minutes`;

    card.append(title, topic, minutes); // Combine the card's elements.
    resultsList.append(card); // Add the card to the results list.
  }

  // Update count grammar for one or multiple returned cases.
  resultCount.textContent = `${results.length} ${results.length === 1 ? "case" : "cases"}`;

  if (results.length === 0) {
    statusMessage.textContent = "No cases found. Try another title keyword.";
  } else if (results.length === caseRecords.length) {
    statusMessage.textContent = "Showing all three cases.";
  } else {
    statusMessage.textContent = `${results.length} matching ${results.length === 1 ? "case found" : "cases found"}.`;
  }
}

// Handle button submission and Enter submission for the search form.
function handleSubmit(event) {
  event.preventDefault(); // Keep the browser from navigating or reloading.

  const form = event.currentTarget;
  const nicknameInput = form.elements.nickname;
  const titleQueryInput = form.elements.titleQuery;
  const greetingMessage = document.getElementById("greetingMessage");
  const statusMessage = document.getElementById("statusMessage");

  const nickname = nicknameInput.value.trim(); // Remove outer nickname spaces.

  if (nickname.length === 0) { // Invalid nickname branch.
    greetingMessage.textContent = ""; // Clear the old personalized greeting.
    nicknameInput.setAttribute("aria-invalid", "true"); // Mark the input visibly invalid.
    nicknameInput.focus(); // Return keyboard focus for correction.
    renderCases(caseRecords); // Restore all three source records.
    statusMessage.textContent = "Enter a fictional nickname to search. All three cases are restored.";
    return; // Skip the title search completely.
  }

  nicknameInput.removeAttribute("aria-invalid");
  greetingMessage.textContent = `Welcome, ${nickname}.`; // Set text only, never HTML.

  const query = titleQueryInput.value; // Read and trim the optional query.
  const matches = searchCases(caseRecords, query); // Search the source without mutating it.
  renderCases(matches); // Replace old rows with fresh matching rows.
}

// Connect JavaScript behavior to the form only when this page contains the form.
const caseSearchForm = document.getElementById("caseSearchForm");
if (caseSearchForm) {
  caseSearchForm.addEventListener("submit", handleSubmit); // Run on button or form submission.

  const nicknameInput = document.getElementById("nicknameInput");
  const titleQueryInput = document.getElementById("titleQuery");

  for (const input of [nicknameInput, titleQueryInput]) { // Check both text fields.
    if (input) {
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") { // Handle Enter explicitly.
          event.preventDefault();
          caseSearchForm.requestSubmit(); // Submit without adding a reload/navigation.
        }
      });
    }
  }

  renderCases(caseRecords); // Show all three records on initial page load.
}
