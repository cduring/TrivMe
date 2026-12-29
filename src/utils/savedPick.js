const STORAGE_KEY = "currentPick";

// Each time a question is asked it gets a new start time, so playing a show
// again never brings back an old pick
function getRound(session, playerId) {
  return [session.id, session.currentQuestionStartTime, playerId].join("|");
}

// Remembers your answer, so refreshing the page can't be used to answer twice
export function savePick(session, playerId, { answer, scoreBefore }) {
  const round = getRound(session, playerId);
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ round, answer, scoreBefore })
  );
}

export function loadPick(session, playerId) {
  const pick = JSON.parse(localStorage.getItem(STORAGE_KEY));
  return pick?.round === getRound(session, playerId) ? pick : null;
}
