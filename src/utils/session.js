// The browser that opened the lobby is the host
export function isHosting(sessionId) {
  const hostedSessionId = localStorage.getItem("isHostingId");
  return hostedSessionId !== null && JSON.parse(hostedSessionId) === sessionId;
}
