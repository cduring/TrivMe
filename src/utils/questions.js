// What still needs fixing before a question can be saved, or null when it's ready
export function findQuestionProblem({ text, options, answer, points }) {
  if (!text.trim()) return "Write the question first";
  if (options.some((option) => !option.trim())) return "Fill in all the answers";
  if (answer === null) return "Choose the correct answer";
  if (points <= 0) return "Points must be more than zero";
  return null;
}

// The first problem in a list, naming the question it's in, or null
export function findFirstProblem(questions, firstNumber = 1) {
  for (const [i, question] of questions.entries()) {
    const problem = findQuestionProblem(question);
    if (problem) return `Question ${firstNumber + i}: ${problem.toLowerCase()}`;
  }
  return null;
}

export function replaceAt(list, index, value) {
  return list.map((item, i) => (i === index ? value : item));
}

export function countLabel(count) {
  return `${count} ${count === 1 ? "question" : "questions"}`;
}
