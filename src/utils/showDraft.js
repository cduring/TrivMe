const DRAFT_KEY = "showDraft";
const ATTEMPT_KEY = "showAttempt";

function load(key) {
  return JSON.parse(sessionStorage.getItem(key));
}

// Keeps a written show that hasn't been saved yet, so refreshing the page
// doesn't lose it. There is one draft per browser tab.
export function saveDraft(draft) {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

export function loadDraft(userId) {
  const draft = load(DRAFT_KEY);
  return draft?.ownerId === userId ? draft : null;
}

export function clearDraft() {
  sessionStorage.removeItem(DRAFT_KEY);
}

// Remembers what AI was asked to write until it's written, so the user can
// try again after a failure or a refresh
export function saveAttempt(attempt) {
  if (attempt) sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempt));
  else sessionStorage.removeItem(ATTEMPT_KEY);
}

export function loadAttempt() {
  const attempt = load(ATTEMPT_KEY);
  // Refreshing the page stops the writing
  return attempt && { ...attempt, status: "failed" };
}
