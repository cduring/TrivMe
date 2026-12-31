// The browser that opened the lobby is the host
export function isHosting(sessionId) {
  const hostedSessionId = localStorage.getItem("isHostingId");
  return hostedSessionId !== null && JSON.parse(hostedSessionId) === sessionId;
}

// The end time isn't cleared between questions. One from before this question
// started belongs to an earlier question, so it doesn't count.
export function isQuestionEndedEarly({
  currentQuestionStartTime,
  currentQuestionEndedAt,
}) {
  if (!currentQuestionStartTime || !currentQuestionEndedAt) return false;
  return new Date(currentQuestionEndedAt) > new Date(currentQuestionStartTime);
}
