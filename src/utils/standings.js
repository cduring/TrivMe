// Ties share a place: scores of 40, 40, 20 rank 1, 1, 3
export function getRank(score, players) {
  return 1 + players.filter((player) => player.score > score).length;
}

export function toOrdinal(number) {
  const lastTwo = number % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return `${number}th`;
  return number + ({ 1: "st", 2: "nd", 3: "rd" }[number % 10] ?? "th");
}
